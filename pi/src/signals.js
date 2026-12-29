/* What Pi is doing, from what it tells its extensions, as the player wants it.
     hear(type, event)   what Pi tells
     read()              { state, helpers, waiting, here } */
const PARTS = {
  thinking_start: 'thinking',
  thinking_delta: 'thinking',
  text_start: 'writing',
  text_delta: 'writing',
  toolcall_start: 'tool',
  toolcall_delta: 'tool',
};
export function createSignals(onMoment) {
  let at = 'idle',
    packing = false,
    asks = 0,
    failed = false;
  const HEARS = {
    agent_start() {
      at = 'thinking';
      failed = false;
    },
    message_update(e) {
      at = PARTS[e.assistantMessageEvent?.type] || at;
    },
    message_end(e) {
      if (e.message?.role === 'assistant') failed = e.message.stopReason === 'error';
    },
    turn_start: () => (at = 'thinking'),
    tool_execution_start: () => (at = 'tool'),
    tool_execution_end(e) {
      onMoment(e.isError ? 'slip' : 'tool');
      at = 'thinking';
    },
    agent_settled(e) {
      at = 'idle';
      onMoment(e.aborted ? 'stopped' : failed ? 'failed' : 'done');
    },
    ui_prompt_start: () => asks++,
    ui_prompt_end: () => (asks = Math.max(0, asks - 1)),
    session_before_compact: () => (packing = true),
    session_compact: () => (packing = false),
    session_compact_failed: () => (packing = false),
  };
  return {
    names: Object.keys(HEARS),
    hear: (type, e) => void HEARS[type]?.(e),
    read: () => ({
      state: asks ? 'waiting' : packing ? 'compacting' : at,
      helpers: [],
      waiting: asks ? 'here' : null,
      here: asks > 0,
    }),
  };
}
