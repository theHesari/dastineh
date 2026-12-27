import Image from "next/image";
import type { ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import styles from "./AccountHead.module.css";

type Props = { name: string; photoUrl?: string; meta?: string; badge?: ReactNode; actions?: ReactNode };

// F-12.R20 (owner's pick 2026-12-27, kit «حساب من» الف): who you are on one side — photo, name, craft · city, badge —
// and your actions on the other; a thin rule under it. Buyers get the person icon and only «خروج».
export function AccountHead({ name, photoUrl, meta, badge, actions }: Props) {
  return (
    <header className={`container ${styles.head}`}>
      <div className={styles.who}>
        {photoUrl ? <Image className={styles.photo} src={photoUrl} alt="" width={72} height={72} /> : <span className={styles.icon}><Icon name="user" size={32} /></span>}
        <div className={styles.text}>
          <h1>{name}</h1>
          {meta && <span className={styles.meta}><bdi>{meta}</bdi></span>}
          {badge}
        </div>
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  );
}
