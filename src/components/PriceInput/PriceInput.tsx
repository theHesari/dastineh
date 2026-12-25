"use client";
import { useState } from "react";
import { copy } from "@/copy";
import { formatToman, parseToman } from "@/lib/money";
import { Field } from "../Field/Field";

type Props = { id: string; onChange?: (value: number | null) => void; name?: string; serverError?: string };

export function PriceInput({ id, onChange, name, serverError }: Props) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const f = copy.artist.form;

  const commit = () => {
    const value = parseToman(text);
    setError(text.trim() && value === null ? f.priceError : null);
    if (value !== null) setText(formatToman(value));
    onChange?.(value);
  };

  return (
    <Field id={id} label={f.price} error={error ?? serverError}>
      <input id={id} name={name} inputMode="numeric" placeholder={f.pricePlaceholder} value={text} onChange={(e) => setText(e.target.value)} onBlur={commit} />
    </Field>
  );
}
