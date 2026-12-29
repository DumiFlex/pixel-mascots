/* Where the mascots can be in ComfyUI: on the nodes of the graph that is open, along the bottom, on the minimap and under the
   bar at the top. In app mode there are no nodes, and they stay clear of the row of finished pictures.

   Nodes are painted on a canvas, or are elements that move with it (Nodes 2.0). Both have the same numbers, so what they stand
   on is worked out from those, once for every picture. Nothing is added to the page for it. */
const NARROW = 90, // px on the screen: less than that is no place for anybody
  TITLE = 30, // how high the title of a node is, when LiteGraph doesn't say
  BESIDE = 260, // px beside the row of pictures in app mode that are enough for them
  APART = 8, // px they keep from it
  TAIL = 22, // px a tail can stick out: so far they stay from where the canvas ends
  BARS = 52, // px: how high the row of toolbars over the canvas is
  NEAR = 140; // px round a mascot in which it matters what it hides

const box = (x0, y0, x1, y1) => ({ x0, y0, x1, y1 });
const isOn = r => !!r && r.width > 0 && r.height > 0;

/* The part of each upper edge that shows. l is in the order it is painted, so what comes later lies on top. A node behind
   others gives its widest free part, and nothing when that is narrow */
export function edges(l, area, least = NARROW) {
  const out = [];
  l.forEach((n, i) => {
    if (n.y0 < area.y0 || n.y0 > area.y1 - 8 || n.x1 < area.x0 || n.x0 > area.x1) return;
    let free = [[Math.max(n.x0, area.x0), Math.min(n.x1, area.x1)]];
    for (const m of l.slice(i + 1))
      if (m.y0 < n.y0 && m.y1 > n.y0)
        free = free.flatMap(([a, b]) =>
          m.x1 <= a || m.x0 >= b
            ? [[a, b]]
            : [
                [a, Math.min(b, m.x0)],
                [Math.max(a, m.x1), b],
              ].filter(([c, d]) => d > c),
        );
    const best = free.reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a), [0, 0]);
    if (best[1] - best[0] >= least)
      out.push({
        id: n.id,
        x0: best[0],
        x1: best[1],
        y: n.y0,
        all: [n.x0, n.x1],
        pad: [n.x0 < area.x0 && best[0] === area.x0 ? TAIL : 0, n.x1 > area.x1 && best[1] === area.x1 ? TAIL : 0],
      });
  });
  return out;
}
/* What is left of the bottom beside the row of pictures: [left, right], null for a side that is narrow. Nothing at all when
   there is no good place on either side */
export const beside = (row, area, least = BESIDE) => {
  const l = [
    [area.x0, row.x0 - APART],
    [row.x1 + APART, area.x1],
  ];
  return l.some(([a, b]) => b - a > least) ? l.map(([a, b]) => (b - a > least / 2 ? [a, b] : null)) : null;
};
/* a node on the screen. `inner` is what it holds, below its title */
export function onScreen(n, ds, left, top, title = TITLE) {
  const bare = n.title_mode === 1 || n.constructor?.title_mode === 1,
    shut = !!n.flags?.collapsed,
    head = bare && !shut ? 0 : title,
    x0 = (n.pos[0] + ds.offset[0]) * ds.scale + left,
    y = (n.pos[1] + ds.offset[1]) * ds.scale + top,
    w = (shut ? n._collapsed_width || 80 : n.size[0]) * ds.scale;
  return { id: n.id, ...box(x0, y - head * ds.scale, x0 + w, shut ? y : y + n.size[1] * ds.scale) };
}
/* where somebody can press something on a node that is only painted: from its first widget to its last */
export function pressed(n, r, scale) {
  const l = n.flags?.collapsed ? [] : (n.widgets || []).filter(w => !w.hidden && Number.isFinite(w.y));
  if (!l.length) return null;
  const top = r.y1 - n.size[1] * scale;
  return box(
    r.x0,
    top + Math.min(...l.map(w => w.y)) * scale,
    r.x1,
    top + Math.max(...l.map(w => w.y + (w.computedHeight || 20))) * scale,
  );
}
/* The node of the open graph a run is at. Inside a subgraph ComfyUI says "12:5", the way down from the top; whoever looks at
   the top sees node 12 at work */
export function seenAs(id, root, open) {
  let at = root;
  for (const part of String(id).split(':')) {
    const n = at?.getNodeById?.(part) ?? at?.getNodeById?.(Number(part));
    if (!n) return null;
    if (at === open) return n;
    at = n.subgraph;
  }
  return null;
}

export function createPlaces({ app, layer, near = () => [] }) {
  const find = q => document.querySelector(q),
    /* a large graph has thousands of elements, so what comes and goes is looked for a few times a second and not for every picture */
    known = new Map(),
    seek = q => {
      const t = performance.now(),
        k = known.get(q);
      if (k && t - k.at < 250) return k.l.filter(e => e.isConnected);
      const l = [...document.querySelectorAll(q)];
      known.set(q, { at: t, l });
      return l;
    },
    marks = new Map(), // a thing to stand on for every node, the same one for as long as the node is there
    title = () => globalThis.LiteGraph?.NODE_TITLE_HEIGHT || TITLE;
  /* something that isn't an element, for the player: see world.js */
  const mark = id => {
    const m = {
      id,
      drawn: true,
      isConnected: true,
      contains: () => false,
      r: box(0, 0, 0, 0),
      all: [0, 0],
      getBoundingClientRect() {
        const { x0, y0, x1, y1 } = m.r;
        return { left: x0, top: y0, right: x1, bottom: y1, width: x1 - x0, height: y1 - y0 };
      },
    };
    return m;
  };
  const floor = mark('floor'),
    halves = [mark('left'), mark('right')], // in app mode the pictures come in between
    ceiling = mark('ceiling');
  let standing = [],
    all = [], // the box of every node
    keep = [],
    floors = [floor],
    graph = null,
    mode = '';

  /* the part of the window that is theirs: the canvas between the sidebars, or the middle of app mode */
  const measure = () => {
    const canvas = find('#graph-canvas-panel')?.getBoundingClientRect(),
      main = find('#main-panel')?.getBoundingClientRect(),
      app = find('#linearCenterPanel')?.getBoundingClientRect();
    if (isOn(app)) return { mode: 'app', ...box(app.left, app.top, app.right, app.bottom), under: app.top };
    if (!isOn(canvas)) return null;
    const gap = isOn(main) ? Math.max(0, Math.min(16, main.bottom - canvas.bottom)) : 0,
      out = isOn(main) ? main : canvas;
    return {
      mode: 'graph',
      ...box(Math.max(out.left, canvas.left - gap), out.top, Math.min(out.right, canvas.right + gap), canvas.bottom + gap),
      under: Math.min(canvas.top, out.top + BARS), // the panel of a run pushes that part down, the nodes stay
    };
  };
  /* the row of finished pictures in app mode */
  const row = () => {
    const l = seek('#linearCenterPanel [data-testid=linear-outputs]')
      .map(e => e.getBoundingClientRect())
      .filter(isOn);
    return l.length
      ? box(
          Math.min(...l.map(r => r.left)),
          Math.min(...l.map(r => r.top)),
          Math.max(...l.map(r => r.right)),
          Math.max(...l.map(r => r.bottom)),
        )
      : null;
  };
  function look() {
    const a = measure();
    layer.classList.toggle('pxc-away', !a);
    if (!a) return;
    mode = a.mode;
    const at = `${a.x0}px ${a.y0}px ${a.x1 - a.x0}px ${a.y1 - a.y0}px`;
    if (layer.dataset.at !== at) {
      layer.dataset.at = at;
      const [left, top, width, height] = at.split(' ');
      Object.assign(layer.style, { left, top, width, height });
    }
    /* They stand to the left and right of that row and never in front of it, or on it when it takes all the room. And a little
       above the edge of the window, or their feet look cut off */
    const pictures = a.mode === 'app' ? row() : null,
      sides = pictures && beside(pictures, a),
      middle = (a.x0 + a.x1) / 2,
      low = pictures && !sides ? pictures.y0 : a.y1 - 3;
    floor.r = box(a.x0, low, a.x1, low);
    floors = [floor];
    /* two halves from the start, so nobody has to come over when the first picture is there */
    if (a.mode === 'app' && (sides || !pictures))
      floors = halves.filter((m, i) => {
        const at = (sides || [
          [a.x0, middle],
          [middle, a.x1],
        ])[i];
        if (at) m.r = box(at[0], low, at[1], low);
        return at;
      });
    ceiling.r = box(a.x0, a.y0, a.x1, a.y0);
    standing = [];
    all = [];
    keep = [];
    const c = app.canvas;
    if (sides) {
      const m = mark('pictures');
      m.r = pictures;
      all = [pictures];
      keep = [m];
    }
    if (a.mode === 'app' || !c?.graph) return;
    if (graph !== c.graph) {
      graph = c.graph;
      marks.clear();
    }
    const { left, top } = c.canvas.getBoundingClientRect(),
      nodes = graph._nodes || graph.nodes || [],
      l = nodes.map(n => onScreen(n, c.ds, left, top, title()));
    all = l;
    const ids = new Set();
    for (const e of edges(l, { ...a, y0: a.under })) {
      let m = marks.get(e.id);
      if (!m) marks.set(e.id, (m = mark(e.id)));
      m.r = box(e.x0, e.y, e.x1, e.y);
      m.all = e.all;
      m.pad = e.pad;
      ids.add(e.id);
      standing.push(m);
    }
    for (const id of marks.keys()) if (!ids.has(id)) marks.delete(id);
    /* elements say themselves that they are a control */
    if (globalThis.LiteGraph?.vueNodesMode) return;
    const who = near();
    l.forEach((r, i) => {
      if (!who.some(p => p.x > r.x0 - NEAR && p.x < r.x1 + NEAR && p.y > r.y0 && p.y < r.y1 + NEAR)) return;
      const p = pressed(nodes[i], r, c.ds.scale);
      if (!p) return;
      const m = mark(nodes[i].id);
      m.r = p;
      keep.push(m);
    });
  }
  return {
    get mode() {
      return mode;
    },
    /* the player asks for this first, for every picture */
    avoid() {
      look();
      return [...keep, ...seek('.selection-toolbox, [data-testid=selection-toolbox], [data-testid=queue-progress-overlay]')];
    },
    /* they stand in front of nodes only when there is no other spot */
    taken: (x0, y0, x1, y1) => all.some(r => r.x0 < x1 && r.x1 > x0 && r.y0 < y1 && r.y1 > y0),
    /* the mark of the node a run is at, when it can be seen */
    of(id) {
      const n = graph && seenAs(id, app.rootGraph || app.graph, graph);
      return (n && marks.get(n.id)) || null;
    },
    list: [
      { id: 'nodes', apart: true, elements: () => standing, of: m => ({ x0: m.all[0], x1: m.all[1] }) },
      { id: 'floor', apart: true, elements: () => floors },
      { id: 'minimap', elements: () => seek('[data-testid=minimap-container]') },
      { id: 'ceiling', hang: true, elements: () => [ceiling] },
    ],
  };
}
