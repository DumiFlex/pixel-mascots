/* Draws beside the page, so that it goes on scrolling and the mascots on it go on moving */
import { drawn } from './film-draw.mjs?v=140';

onmessage = async ({ data: { n, of } }) => {
  try {
    const answer = await drawn(of);
    postMessage({ n, answer }, answer.dots ? [answer.dots.buffer] : []);
  } catch {
    postMessage({ n, answer: null }); // it couldn't be fetched: asked for again with the next picture
  }
};
postMessage({ ready: true });
