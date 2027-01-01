/* The slow things about a pet, beside the page, so that the mascots on it go on moving.
   { id } asks which animations fit; { id, look, choice } for the file. */
import { packOf } from '../dist/parts/player.mjs';
import { petFile } from './pet-file.mjs?v=140';
import { fitting } from './pet.mjs?v=140';

onmessage = async ({ data: { id, look, choice } }) => {
  const pack = await packOf(id);
  if (!look) return postMessage({ fitting: fitting(pack) });
  const { name, bytes } = await petFile(pack, look, choice, done => postMessage({ done }));
  postMessage({ name, bytes }, [bytes.buffer]);
};
