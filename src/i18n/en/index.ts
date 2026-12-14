// 🌐 English dictionary: shob domain er file eksathe. Key = data te lekha Bangla string (hubohu).
import core from './core';
import hangul from './hangul';
import phrases from './phrases';
import academic from './academic';
import money from './money';
import misc from './misc';
import cards from './cards';

const EN: Record<string, string> = { ...core, ...hangul, ...phrases, ...academic, ...money, ...misc, ...cards };

export default EN;
