"use client";
import { copy } from "@/copy";
import { Icon } from "../Icon/Icon";
import styles from "./UploadDrop.module.css";

type Props = { id: string; label: string; onFiles: (files: File[]) => void; hint?: string };

export function UploadDrop({ id, label, onFiles, hint }: Props) {
  return (
    <div className={styles.wrap}>
      <label
        className={styles.drop}
        htmlFor={id}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          onFiles([...e.dataTransfer.files]);
        }}
      >
        <Icon name="image" size={28} />
        <span>{copy.artist.form.upload}</span>
      </label>
      <input
        id={id}
        className="visually-hidden"
        type="file"
        accept="image/*"
        aria-label={label}
        onChange={(e) => onFiles([...(e.target.files ?? [])])}
      />
      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  );
}
