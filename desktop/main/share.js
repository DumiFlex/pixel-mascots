/* Windows' own window for sharing (Windows 10 and 11). It lists the people and programs a file can go to; what you choose
   there and what happens then is between you and Windows. We hand it one picture and nothing else. */
import koffi from 'koffi';
import { as, call, fine, get, named, ours, release, write } from './com.js';

const base = koffi.load('combase.dll'),
  user = koffi.load('user32.dll'),
  WindowsCreateString = base.func(
    'int32_t __stdcall WindowsCreateString(const char16_t *text, uint32_t length, _Out_ intptr_t *to)',
  ),
  WindowsDeleteString = base.func('int32_t __stdcall WindowsDeleteString(intptr_t text)'),
  RoGetActivationFactory = base.func('int32_t __stdcall RoGetActivationFactory(intptr_t name, intptr_t id, _Out_ intptr_t *to)'),
  CreateWindowEx = user.func(
    'intptr_t __stdcall CreateWindowExW(uint32_t ex, const char16_t *kind, const char16_t *title, uint32_t style, int32_t x, int32_t y, int32_t w, int32_t h, intptr_t parent, intptr_t menu, intptr_t app, intptr_t more)',
  ),
  DestroyWindow = user.func('int32_t __stdcall DestroyWindow(intptr_t hwnd)'),
  SetForegroundWindow = user.func('int32_t __stdcall SetForegroundWindow(intptr_t hwnd)'),
  GetForegroundWindow = user.func('intptr_t __stdcall GetForegroundWindow()');

const ID = {
  interop: '3A3DCD6C-3EAB-43DC-BCDE-45671CE800C8', // IDataTransferManagerInterop, for programs like this one
  manager: 'A5CAEE9B-8708-49D1-8D36-67D25A8DA00C',
  asked: 'EC6F9CC8-46D0-5E0E-B4D2-7D7773AE37A0', // TypedEventHandler<DataTransferManager, DataRequestedEventArgs>
  files: '5984C710-DAF2-43C8-8BB4-A4D3EACFD03F', // IStorageFileStatics
  item: '4207A996-CA2F-42F7-BDE8-8B10457A7F30', // IStorageItem
  wait: '00000036-0000-0000-C000-000000000046', // IAsyncInfo
  list: 'BB8B8418-65D1-544B-B083-6D172F568C73', // IIterable<IStorageItem>
  walk: '05B487C2-3830-5D3C-98DA-25FA11542DBD', // IIterator<IStorageItem>
};
/* Windows has strings of its own */
function string(text, fn) {
  const to = [0];
  fine(WindowsCreateString(text, text.length, to), 'a string');
  try {
    return fn(to[0]);
  } finally {
    WindowsDeleteString(to[0]);
  }
}
const factory = (name, id) =>
  string(name, s => {
    const to = [0];
    fine(RoGetActivationFactory(s, named(id), to), name);
    return to[0];
  });

const SETTLES = 1500; // ms from when it fetches the picture until its window surely is in front
const COMES = 12000; // ms Windows has for its window: the first time after a start it can take more than six seconds
let now = null, // what is being shared: { item, title }
  made = null;
/* what Windows calls: for what is shared, and to go through the list of files, which has one in it */
function make() {
  let at = 0;
  const hold = object => {
      call(object, 1); // one more who has it
      return object;
    },
    walk = ours(
      ID.walk,
      [
        [1, out => write(out, at ? 0 : hold(now.item))],
        [1, out => write(out, at ? 0 : 1, 'uint8_t')],
        [1, out => write(out, (at = 1) && 0, 'uint8_t')],
        [
          3,
          (room, items, out) => {
            const n = at || !(Number(room) & 0xffffffff) ? 0 : 1;
            if (n) write(items, hold(now.item));
            at ||= n;
            write(out, n, 'uint32_t');
          },
        ],
      ],
      true,
    ),
    list = ours(
      ID.list,
      [
        [
          1,
          out => {
            at = 0;
            write(out, walk);
          },
        ],
      ],
      true,
    );
  return {
    asked: ours(ID.asked, [
      [
        2,
        (_, args) => {
          const request = get(args, 6),
            data = get(request, 6),
            about = get(data, 7);
          string(now.title, s => call(about, 7, s));
          call(data, 22, list);
          for (const x of [about, data, request]) release(x);
          now.asked = Date.now();
        },
      ],
    ]),
  };
}
async function itemOf(file) {
  const statics = factory('Windows.Storage.StorageFile', ID.files),
    job = string(file, s => get(statics, 6, s)),
    info = as(job, ID.wait);
  release(statics);
  try {
    for (let i = 0; i < 200; i++) {
      const state = Number(get(info, 7)); // 0 at it, 1 done
      if (state > 1) throw new Error('Windows can’t read the picture');
      if (state === 1) {
        const found = get(job, 8),
          item = as(found, ID.item);
        release(found);
        return item;
      }
      await new Promise(r => setTimeout(r, 20));
    }
    throw new Error('Windows takes too long to read the picture');
  } finally {
    release(info);
    release(job);
  }
}
/* Ours covers all screens, and Windows puts its window in the middle of the one that asks. So a tiny one asks, where the
   picture is. It goes when the keyboard comes back to it, which is when Windows' window has closed */
let owner = 0,
  timer = 0,
  after = null;
function gone() {
  clearInterval(timer);
  if (owner) DestroyWindow(owner);
  owner = 0;
  const done = after;
  after = null;
  done?.();
}
/* Until Windows' window is up nothing of ours may touch what is in front: it only comes for the one that is */
export const busy = () => !!owner && (!now.asked || Date.now() - now.asked < SETTLES);
function ownerAt(x, y) {
  gone();
  const POPUP = 0x90000000, // and it can be "seen", or it couldn't be in front
    NO_BUTTON = 0x80,
    ON_TOP = 8;
  owner = CreateWindowEx(NO_BUTTON | ON_TOP, 'STATIC', 'Pixel Mascots', POPUP, Math.round(x), Math.round(y), 1, 1, 0, 0, 0, 0);
  if (!owner) throw new Error('no window to share from');
  SetForegroundWindow(owner);
  let left = false,
    back = 0;
  timer = setInterval(() => {
    if (!now.asked) return; // Windows is still at it
    if (GetForegroundWindow() !== owner) [left, back] = [true, 0];
    else if (left && ++back > 1) gone();
  }, 500);
  return owner;
}
/* x, y: the middle of the picture, in pixels of the screen. closed: called once when Windows' window has gone again */
export async function share(file, title, x, y, closed) {
  const item = await itemOf(file);
  release(now?.item);
  now = { item, title };
  made ||= make();
  const hwnd = ownerAt(x, y);
  after = closed;
  try {
    const interop = factory('Windows.ApplicationModel.DataTransfer.DataTransferManager', ID.interop),
      manager = get(interop, 3, hwnd, named(ID.manager));
    get(manager, 6, made.asked);
    call(interop, 4, hwnd);
    release(manager);
    release(interop);
  } catch (e) {
    gone();
    throw e;
  }
  /* Windows says nothing when no window comes. But the first thing its window does is fetch the picture */
  const mine = now;
  for (let i = 0; i < COMES / 50 && !mine.asked; i++) await new Promise(r => setTimeout(r, 50));
  if (mine.asked) return;
  if (now === mine) gone();
  throw new Error('Windows opened no share window');
}
/* Is there such a window here? */
export function can() {
  try {
    release(factory('Windows.ApplicationModel.DataTransfer.DataTransferManager', ID.interop));
    return true;
  } catch {
    return false;
  }
}
