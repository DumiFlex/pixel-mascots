/* The place of the panel, as it is kept: a part of the room there is, see src/moving.js. In here because the app is packed
   without src */
export const CORNER = [1, 1];
export const placeIn = raw =>
  Array.isArray(raw) && raw.length === 2 && raw.every(n => Number.isFinite(n) && n >= 0 && n <= 1) ? raw : CORNER;
