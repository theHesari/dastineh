"use client";
import { useState } from "react";
import { copy } from "@/copy";
import { Icon } from "../Icon/Icon";
import styles from "./UploadDrop.module.css";

type Props = { id: string; label: string; onFiles?: (files: File[]) => void; hint?: string; name?: string; error?: string };

export function UploadDrop({ id, label, onFiles, hint, name, error }: Props) {
  const [chosen, setChosen] = useState<string>();
  const pick = (files: File[]) => {
    setChosen(files[0]?.name);
    onFiles?.(files);
  };
  return (
    <div className={styles.wrap}>
      <label
        className={styles.drop}
        htmlFor={id}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          pick([...e.dataTransfer.files]);
        }}
      >
        <Icon name="image" size={28} />
        <span>{chosen ? copy.artist.form.chosen(chosen) : copy.artist.form.upload}</span>
      </label>
      <input
        id={id}
        className="visually-hidden"
        type="file"
        accept="image/*"
        name={name}
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => pick([...(e.target.files ?? [])])}
      />
      {hint && <span className={styles.hint}>{hint}</span>}
      {error && <span id={`${id}-error`} role="alert" className={styles.error}><Icon name="error" size={16} />{error}</span>}
    </div>
  );
}
