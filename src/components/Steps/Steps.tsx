import styles from "./Steps.module.css";

export function Steps({ items, tone = "indigo" }: { items: readonly string[]; tone?: "seal" | "indigo" }) {
  return (
    <ol className={`${styles.steps} ${styles[tone]}`}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ol>
  );
}
