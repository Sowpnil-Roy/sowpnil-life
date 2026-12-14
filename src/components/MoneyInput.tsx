import { useEffect, useState } from 'react';
import { currencies } from '../data/money';
import type { Currency } from '../data/types';
import { groupDigits, parseAmount } from '../lib/money';
import { t } from '../lib/i18n';

interface Props {
  amount: number;
  currency: Currency;
  onChange: (amount: number, currency: Currency) => void;
  label?: string;
  fixedCurrency?: boolean; // currency bodlano jabe na
  placeholder?: string;
}

const toText = (n: number) => (n > 0 ? groupDigits(String(n)) : '');

/** Amount (comma shoho, negative hoy na) + currency select */
export default function MoneyInput({ amount, currency, onChange, label, fixedCurrency = false, placeholder = '0' }: Props) {
  const [text, setText] = useState(() => toText(amount));

  // Baire theke amount bodlale (reset/import) input o bodlabe
  useEffect(() => {
    setText(t => (parseAmount(t) === amount ? t : toText(amount)));
  }, [amount]);

  const input = (
    <div className="money-input">
      <input
        type="text"
        inputMode="decimal"
        value={text}
        placeholder={placeholder}
        aria-label={label ?? t('পরিমাণ', 'Amount')}
        onChange={e => {
          const next = groupDigits(e.target.value);
          setText(next);
          onChange(parseAmount(next), currency);
        }}
      />
      {fixedCurrency ? (
        <span className="money-cur fixed">{currencies.find(c => c.id === currency)?.label}</span>
      ) : (
        <select
          className="money-cur"
          value={currency}
          aria-label={t('মুদ্রা', 'Currency')}
          onChange={e => onChange(parseAmount(text), e.target.value as Currency)}
        >
          {currencies.map(c => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      )}
    </div>
  );

  if (!label) return input;
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {input}
    </label>
  );
}
