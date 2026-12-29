/* Windows' objects, called from here, and small ones of ours that Windows can call. An object is a pointer to a list of
   functions, and what one of them does is known by its place in that list. Everything we hand over fits into one register, so
   a method is told by how many parameters it takes. */
import koffi from 'koffi';

const PTR = koffi.sizeof('void *'),
  types = [];
const type = n => (types[n] ||= koffi.proto('__stdcall', `Method${n}`, 'int32_t', ['intptr_t', ...Array(n).fill('intptr_t')]));
export const write = (at, value, kind = 'intptr_t') => koffi.encode(BigInt(at), kind, value);
export const read = (at, kind = 'intptr_t') => koffi.decode(BigInt(at), kind);

/* less than 0 is how they say that something went wrong */
export function fine(code, what) {
  if (code < 0) throw new Error(`${what}: 0x${(code >>> 0).toString(16)}`);
}
export function call(object, place, ...values) {
  const fn = read(BigInt(read(object)) + BigInt(place * PTR));
  fine(koffi.call(BigInt(fn), type(values.length), object, ...values), `method ${place}`);
}
/* one that gives something back where its last parameter points */
export function get(object, place, ...values) {
  const out = koffi.alloc('intptr_t', 1);
  try {
    write(koffi.address(out), 0);
    call(object, place, ...values, koffi.address(out));
    return read(koffi.address(out));
  } finally {
    koffi.free(out);
  }
}
export const release = object => object && koffi.call(BigInt(read(BigInt(read(object)) + BigInt(2 * PTR))), type(0), object);

/* "3A3DCD6C-3EAB-…" as the 16 bytes Windows knows it by */
export function guid(text) {
  const b = Buffer.from(text.replaceAll('-', ''), 'hex');
  return Buffer.concat([b.subarray(0, 4).reverse(), b.subarray(4, 6).reverse(), b.subarray(6, 8).reverse(), b.subarray(8)]);
}
/* where such a name is, for a method that takes one */
const names = new Map();
export function named(text) {
  if (!names.has(text)) {
    const at = koffi.alloc('uint8_t', 16);
    guid(text).forEach((v, i) => write(koffi.address(at) + BigInt(i), v, 'uint8_t'));
    names.set(text, koffi.address(at));
  }
  return names.get(text);
}
/* the same object as another interface */
export const as = (object, id) => get(object, 0, named(id));

const UNKNOWN = '00000000-0000-0000-C000-000000000046',
  INSPECTABLE = 'AF86E2E0-B12D-4C6A-9C5A-D7AA65101E90',
  AGILE = '94EA2B94-E9CC-49E0-C0FF-EE64CA8F5B90',
  NO_INTERFACE = 0x80004002 | 0,
  FAILED = 0x80004005 | 0;
/* An object of ours. id: the interface it is   methods: [how many parameters, what it does], after the three that every object
   has, and three more when it is inspectable. Make each of them once: they stay, so nobody has to count who still holds them */
export function ours(id, methods, inspectable = false) {
  const known = [UNKNOWN, AGILE, id, ...(inspectable ? [INSPECTABLE] : [])].map(guid);
  let self = 0;
  const is = (wanted, out) => {
    const name = Buffer.from(Array.from({ length: 16 }, (_, i) => read(BigInt(wanted) + BigInt(i), 'uint8_t'))),
      ok = known.some(g => g.equals(name));
    write(out, ok ? self : 0);
    return ok ? 0 : NO_INTERFACE;
  };
  const nothing = n => [n, () => FAILED], // which interfaces it has, what it is called, how much it is trusted: nobody asks
    all = [[2, is], [0, () => 2], [0, () => 1], ...(inspectable ? [nothing(2), nothing(1), nothing(1)] : []), ...methods],
    list = koffi.alloc('intptr_t', all.length),
    object = koffi.alloc('intptr_t', 1);
  all.forEach(([n, fn], i) => {
    const run = (_, ...values) => {
      try {
        return fn(...values) ?? 0;
      } catch (e) {
        console.error('pixel mascots:', e.message);
        return FAILED;
      }
    };
    write(koffi.address(list) + BigInt(i * PTR), koffi.address(koffi.register(run, koffi.pointer(type(n)))));
  });
  write(koffi.address(object), koffi.address(list));
  self = koffi.address(object);
  return self;
}
