import type { Phrase } from '../data/types';
import { speak } from './speech';
import { isEn, tx } from './i18n';

const wait = (ms: number, stop: () => boolean) =>
  new Promise<void>(resolve => {
    const start = Date.now();
    const tick = () => (stop() || Date.now() - start >= ms ? resolve() : setTimeout(tick, 100));
    tick();
  });

/** 🎧 Hands-free: prottek phrase 2 bar, majhe nije repeat korar shomoy */
export async function playCategory(
  phrases: Phrase[],
  stop: () => boolean,
  onIndex: (i: number) => void,
  withMeaning = false,
) {
  for (let i = 0; i < phrases.length; i++) {
    if (stop()) break;
    const p = phrases[i];
    onIndex(i);
    await speak(p.ko, 'ko-KR', 0.8);
    if (stop()) break;
    await wait(1500, stop); // nije repeat korar shomoy
    if (stop()) break;
    await speak(p.ko, 'ko-KR', 0.8);
    if (withMeaning && !stop()) {
      await wait(600, stop);
      // App er bhasha onujayi mane: English mode e English voice
      if (isEn()) await speak(tx(p.bn), 'en-US', 0.95);
      else await speak(p.bn, 'bn-BD', 0.95);
    }
    await wait(2500, stop);
  }
}
