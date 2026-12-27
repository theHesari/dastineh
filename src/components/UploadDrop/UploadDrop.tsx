"use client";
import { useState } from "react";
import { copy } from "@/copy";
import { Icon } from "../Icon/Icon";

// maxBytes/tooBig: refuse oversized files at once (they would exceed the request limit). chosenName: kept across a server round-trip.
type Props = {
  id: string; label: string; onFiles?: (files: File[]) => void; hint?: string; name?: string; error?: string;
  maxBytes?: number; tooBig?: string; chosenName?: string;
};

export function UploadDrop({ id, label, onFiles, hint, name, error, maxBytes, tooBig, chosenName }: Props) {
  const [chosen, setChosen] = useState<string | undefined>(chosenName);
  const [localError, setLocalError] = useState<string>();
  const [dismissed, setDismissed] = useState<string>(); // the server error a new pick has answered
  const pick = (files: File[], input?: HTMLInputElement) => {
    const tooLarge = maxBytes !== undefined && files.some((f) => f.size > maxBytes);
    if (tooLarge && input) input.value = "";
    setLocalError(tooLarge ? tooBig : undefined);
    setDismissed(error);
    setChosen(tooLarge ? undefined : files[0]?.name);
    if (!tooLarge) onFiles?.(files);
  };
  const shownError = localError ?? (error !== dismissed ? error : undefined);
  return (
    <div className="group grid gap-1">
      <label
        className={[
          "grid min-h-35 cursor-pointer place-items-center gap-2 rounded-none border border-dashed border-stone bg-cream p-6",
          "text-center text-(length:--text-small) text-stone [&_svg]:text-ink",
          "group-focus-within:outline-2 group-focus-within:outline-offset-2 group-focus-within:outline-ink",
        ].join(" ")}
        htmlFor={id}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          pick([...e.dataTransfer.files]);
        }}
      >
        <Icon name="image" size={28} />
        <span>{chosen ? <>{copy.artist.form.chosen} <bdi>{chosen}</bdi></> : copy.artist.form.upload}</span>
      </label>
      <input
        id={id}
        className="visually-hidden"
        type="file"
        accept="image/*"
        name={name}
        aria-label={label}
        aria-invalid={shownError ? true : undefined}
        aria-describedby={shownError ? `${id}-error` : undefined}
        onChange={(e) => pick([...(e.target.files ?? [])], e.target)}
      />
      {hint && <span className="text-(length:--text-caption) text-stone">{hint}</span>}
      {shownError && <span id={`${id}-error`} role="alert" className="flex items-center gap-1 text-(length:--text-caption) text-error"><Icon name="error" size={16} />{shownError}</span>}
    </div>
  );
}
