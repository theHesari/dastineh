import { copy } from "@/copy";
import styles from "./sell.module.css";

// Why sell on Dastineh: three short reasons on column lines.
export function SellReasons() {
  return (
    <div className={styles.cols}>
      {copy.sell.why.map((w) => (
        <div key={w.title} className={styles.item}>
          <h3>{w.title}</h3>
          <p>{w.body}</p>
        </div>
      ))}
    </div>
  );
}
