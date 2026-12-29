/* What ComfyUI is doing, from the events its server sends to every page. Nothing is asked for and nothing is kept: only that
   something began, at which node, and how it ended.

     onState(state)     idle, thinking (a run has begun), tool (a node is counting its steps)
     onNode(id)         a node has been at work for a moment, so it is worth going there
     onDone(cheer)      a run is finished; cheer: this one is worth a party
     onFailed(id)       something went wrong, at this node */
const SOON = 700, // ms: what is over before that never looks like work
  STAY = 1300, // ms a node works before anybody sets out for it
  REAL = 3000, // ms: a shorter run had nothing to compute
  AGAIN = 20000; // ms between two parties

export function createSignals({ api, onState, onNode, onDone, onFailed, now = () => performance.now() }) {
  let run = null,
    state = 'idle',
    cheered = -AGAIN,
    waiting = 0, // runs in the queue, with the one that is going on
    soon = 0,
    stay = 0;
  const say = x => {
    if (x === state) return;
    state = x;
    onState(x);
  };
  const begin = id => {
    clearTimeout(soon);
    run = { id, from: now(), node: null };
    soon = setTimeout(() => say(run?.busy || 'thinking'), SOON);
  };
  const end = () => {
    clearTimeout(soon);
    clearTimeout(stay);
    const r = run;
    run = null;
    say('idle');
    return r;
  };
  /* a run that began before this page was there, or while it wasn't connected */
  const known = id => {
    if (!run || (id && run.id && run.id !== id)) begin(id);
    return run;
  };
  const busy = (r, x) => {
    r.busy = x;
    if (state !== 'idle') say(x);
  };
  const at = (r, node) => {
    if (r.node === node) return;
    r.node = node;
    busy(r, 'thinking');
    clearTimeout(stay);
    stay = setTimeout(() => run?.node === node && onNode(node), STAY);
  };
  const on = {
    status: ({ detail: d }) => {
      waiting = d?.exec_info?.queue_remaining ?? 0;
      if (d && !waiting && run) end(); // the end of it got lost on the way
    },
    execution_start: ({ detail: d }) => begin(d?.prompt_id),
    executing: ({ detail: d }) => {
      const node = d && typeof d === 'object' ? (d.display_node ?? d.node) : d;
      if (node !== null && node !== undefined) at(known(d?.prompt_id), String(node));
    },
    progress: ({ detail: d }) => {
      if (!(d?.max > 1)) return;
      const r = known(d.prompt_id);
      if (r.busy !== 'tool') busy(r, 'tool');
    },
    execution_success: () => {
      const r = end();
      if (!r || now() - r.from < REAL) return;
      const cheer = waiting <= 1 && now() - cheered > AGAIN;
      if (cheer) cheered = now();
      onDone(cheer);
    },
    execution_error: ({ detail: d }) => {
      end();
      onFailed(d?.node_id === undefined || d.node_id === null ? null : String(d.node_id));
    },
    execution_interrupted: end,
    reconnecting: end,
  };
  for (const [k, fn] of Object.entries(on)) api.addEventListener(k, fn);
  return {
    stop() {
      for (const [k, fn] of Object.entries(on)) api.removeEventListener(k, fn);
      end();
    },
  };
}
