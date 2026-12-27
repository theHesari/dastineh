import { copy } from "@/copy";
import styles from "./SellReasons.module.css";

// Why sell on Dastineh: three short reasons. Content only: /sell puts it in a margin Section.
export function SellReasons() {
  return (
    <div className={styles.why}>
      {copy.sell.why.map((w) => (
        <div key={w.title} className={styles.point}>
          <h3>{w.title}</h3>
          <p>{w.body}</p>
        </div>
      ))}
    </div>
  );
}
