import type { VocabCard } from '../data/types';
import { romanize } from './hangul';
import { useStored } from './useStored';

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** Transcript/conversation er line → "Conversation" flashcard deck. Agei thakle false. */
export function useAddCard() {
  const [, setCustom] = useStored<VocabCard[]>('kl.customCards', []);
  return (ko: string, meaning: string): boolean => {
    let added = false;
    setCustom(prev => {
      if (prev.some(c => c.ko === ko)) return prev;
      added = true;
      return [...prev, { id: `tr-${uid()}`, deck: 'transcript', ko, rom: romanize(ko), bn: meaning }];
    });
    return added;
  };
}
