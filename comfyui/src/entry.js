/* What ComfyUI loads on every page: small, so a page without mascots pays nothing for them. It adds the settings, two commands
   and a page of the sidebar, and fetches the rest when it is needed. */
import { app } from '../../scripts/app.js';
import { api } from '../../scripts/api.js';

const NAME = 'PixelMascots',
  TAB = 'pixel-mascots',
  FACE =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='1 1 10 10' shape-rendering='crispEdges'%3E%3Cpath d='M3 2h6v1h1v1h1v5h-1v1H2V9H1V4h1V3h1zM3 4v3h2V4zM7 4v3h2V4zM4 5h1v2H4zM8 5h1v2H8z' fill-rule='evenodd'/%3E%3C/svg%3E";

const settings = () => app.extensionManager.setting,
  get = name => settings().get(`${NAME}.${name}`) ?? true;
let ready = false; // settings call onChange before anything is there
let mascots = null; // the promise of what mascots.js gives

const host = {
  version: VERSION,
  app,
  api,
  get,
  set: (name, value) => settings().set(`${NAME}.${name}`, value),
  locale: () => settings().get('Comfy.Locale') || 'en',
  /* false when our page isn't in the sidebar */
  sidebar() {
    const m = app.extensionManager,
      there = m.getSidebarTabs?.().some(t => t.id === TAB);
    if (!there || !document.querySelector('[data-testid=side-toolbar]')) return false;
    if (m.sidebarTab.activeSidebarTabId !== TAB) m.sidebarTab.toggleSidebarTab(TAB);
    return true;
  },
};
const load = () => {
  mascots ||= import('./lib/mascots.mjs')
    .then(m => m.start(host))
    .catch(e => {
      mascots = null;
      console.error('Pixel Mascots:', e);
      app.extensionManager.toast.add({
        severity: 'error',
        summary: 'Pixel Mascots',
        detail: 'They could not be loaded. Reload the page to try again.',
        life: 6000,
      });
      throw e;
    });
  return mascots;
};
/* our view in an element ComfyUI gives us. It may be gone before we are ready */
const fill = (e, what) => {
  let out = null,
    over = false;
  load().then(
    m => {
      if (!over) out = m[what](e);
    },
    () => {},
  );
  return () => {
    over = true;
    out?.();
  };
};

let close = null;
const tab = {
  id: TAB,
  icon: 'pxc-face',
  title: 'Mascots',
  tooltip: 'Pixel Mascots',
  type: 'custom',
  render(e) {
    e.style.height = '100%';
    close?.();
    close = fill(e, 'dock');
  },
  destroy() {
    close?.();
    close = null;
  },
};
const button = on => {
  const m = app.extensionManager,
    there = m.getSidebarTabs?.().some(t => t.id === TAB);
  if (on && !there) m.registerSidebarTab(tab);
  if (!on && there) m.unregisterSidebarTab(TAB);
};

app.registerExtension({
  name: NAME,
  settings: [
    {
      id: `${NAME}.Show`,
      sortOrder: 40,
      name: 'Show mascots',
      tooltip: 'Off means off: nobody is drawn and nothing of them runs. Levels and clothes stay.',
      category: ['Pixel Mascots', 'Mascots', 'Show'],
      type: 'boolean',
      defaultValue: true,
      onChange: on => {
        if (ready && (on || mascots))
          load().then(
            m => m.show(on),
            () => {},
          );
      },
    },
    {
      id: `${NAME}.Follow`,
      sortOrder: 30,
      name: 'One of them goes to the node that is at work',
      category: ['Pixel Mascots', 'Mascots', 'Follow'],
      type: 'boolean',
      defaultValue: true,
    },
    {
      id: `${NAME}.Button`,
      sortOrder: 20,
      name: 'Button in the sidebar',
      tooltip: 'Everything else about them is behind it: food, clothes, levels, and where they may go.',
      category: ['Pixel Mascots', 'Mascots', 'Button'],
      type: 'boolean',
      defaultValue: true,
      onChange: on => ready && button(on),
    },
    {
      id: `${NAME}.Letter`,
      sortOrder: 10,
      name: 'A letter from them',
      category: ['Pixel Mascots', 'Who made them', 'Letter'],
      defaultValue: null,
      type: () => {
        const e = document.createElement('div');
        fill(e, 'letter');
        return e;
      },
    },
  ],
  commands: [
    {
      id: `${NAME}.Open`,
      label: 'Pixel Mascots: open their panel',
      icon: 'pxc-face',
      function: () => load().then(m => m.open()),
    },
    {
      id: `${NAME}.Toggle`,
      label: 'Pixel Mascots: show or hide them',
      icon: 'pxc-face',
      function: () => host.set('Show', !get('Show')),
    },
  ],
  setup() {
    ready = true;
    const s = document.createElement('style');
    s.textContent = `.pxc-face{display:inline-block;width:1em;height:1em;background:currentColor;mask:url("${FACE}") center/contain no-repeat}`;
    document.head.append(s);
    if (get('Button')) button(true);
    app.ui.settings.addEventListener('Comfy.Locale.change', () =>
      mascots?.then(
        m => m.speak(),
        () => {},
      ),
    );
    /* the workflow comes first */
    if (get('Show')) setTimeout(() => load().catch(() => {}), 300);
  },
});
