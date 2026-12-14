import { useCallback, useEffect, useState } from 'react';
import type { Currency } from '../data/types';
import { load, save } from './storage';
import { useStored } from './useStored';

export const RATES_KEY = 'kl.money.rates';
export const MANUAL_RATES_KEY = 'kl.money.manualRates';
const API_URL = 'https://open.er-api.com/v6/latest/USD';

/** 1 USD = koto KRW / BDT */
export interface Rates {
  KRW: number;
  BDT: number;
  USD: 1;
  updated: string; // ISO
  source: 'live' | 'cache' | 'manual';
}

export interface ManualRates {
  KRW?: number;
  BDT?: number;
  updated?: string;
}

interface CachedRates {
  KRW: number;
  BDT: number;
  updated: string;
  fetchedAt: string;
}

const isRate = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n) && n > 0;

// Ei session e ekbar live pele bar bar network e jabe na
let sessionRates: CachedRates | null = null;

async function fetchLive(): Promise<CachedRates | null> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(API_URL, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      result?: string;
      rates?: Record<string, number>;
      time_last_update_unix?: number;
    };
    const krw = data.rates?.KRW;
    const bdt = data.rates?.BDT;
    if (data.result !== 'success' || !isRate(krw) || !isRate(bdt)) return null;
    const now = new Date().toISOString();
    const rates: CachedRates = {
      KRW: krw,
      BDT: bdt,
      updated: data.time_last_update_unix ? new Date(data.time_last_update_unix * 1000).toISOString() : now,
      fetchedAt: now,
    };
    save(RATES_KEY, rates);
    return rates;
  } catch {
    return null; // offline / timeout / bad json
  }
}

function readCache(): CachedRates | null {
  const c = load<CachedRates | null>(RATES_KEY, null);
  return c && isRate(c.KRW) && isRate(c.BDT) ? c : null;
}

/** Manual rate thakle sheta jete. Kono rate na thakle null. */
function combine(base: CachedRates | null, baseSource: 'live' | 'cache', manual: ManualRates): Rates | null {
  const mKRW = isRate(manual.KRW) ? manual.KRW : undefined;
  const mBDT = isRate(manual.BDT) ? manual.BDT : undefined;
  const KRW = mKRW ?? base?.KRW;
  const BDT = mBDT ?? base?.BDT;
  if (!isRate(KRW) || !isRate(BDT)) return null;
  const usedManual = mKRW !== undefined || mBDT !== undefined;
  return {
    KRW,
    BDT,
    USD: 1,
    updated: (usedManual ? manual.updated : undefined) ?? base?.updated ?? '',
    source: usedManual ? 'manual' : baseSource,
  };
}

export const loadManualRates = () => load<ManualRates>(MANUAL_RATES_KEY, {});

/** Network chara, ekhoni ja ache (cache + manual) */
export function getCachedRates(): Rates | null {
  if (sessionRates) return combine(sessionRates, 'live', loadManualRates());
  return combine(readCache(), 'cache', loadManualRates());
}

/** Live rate (open.er-api.com) → fail hole cache → manual rate shobar upore. Kokhono throw kore na. */
export async function getRates(opts: { force?: boolean } = {}): Promise<Rates | null> {
  if (!sessionRates || opts.force) {
    const live = await fetchLive();
    if (live) sessionRates = live;
  }
  if (sessionRates) return combine(sessionRates, 'live', loadManualRates());
  return combine(readCache(), 'cache', loadManualRates());
}

export function convert(amount: number, from: Currency, to: Currency, rates: Pick<Rates, Currency>): number {
  if (from === to) return amount;
  return (amount / rates[from]) * rates[to];
}

export const SYMBOL: Record<Currency, string> = { KRW: '₩', BDT: '৳', USD: '$' };

/** ₩1,250,000 · ৳12,500 · $300.00 */
export function format(amount: number, currency: Currency): string {
  const digits = currency === 'USD' ? 2 : 0;
  const rounded = Number(Math.abs(amount).toFixed(digits));
  const s = rounded.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${amount < 0 && rounded !== 0 ? '-' : ''}${SYMBOL[currency]}${s}`;
}

/** Page e rate: prothome cache/manual dekhay, tarpor live ane. Manual bodlale abar hishab. */
export function useRates() {
  const [manual] = useStored<ManualRates>(MANUAL_RATES_KEY, {});
  const [rates, setRates] = useState<Rates | null>(() => getCachedRates());
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async (force = false) => {
    setLoading(true);
    setRates(await getRates({ force }));
    setLoading(false);
  }, []);

  const manualSig = JSON.stringify(manual);
  useEffect(() => {
    void refresh();
  }, [refresh, manualSig]);

  return { rates, loading, refresh };
}
