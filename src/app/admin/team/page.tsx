import Link from "next/link";
import { listTeam } from "@/api/adminDetails";
import { Button } from "@/components/Button/Button";
import { Field } from "@/components/Field/Field";
import { copy } from "@/copy";
import { requireTeam } from "@/features/auth/session";
import { teamMember } from "@/features/team/actions";
import { TeamPage } from "@/features/team/TeamPage";
import styles from "@/features/admin/admin.module.css";
import { toPersianDigits } from "@/lib/digits";

const T = copy.ops.team;
const day = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { dateStyle: "medium" });

async function Team() {
  const me = await requireTeam();
  const team = await listTeam();
  return (
    <>
      <section aria-labelledby="t-members"><h2 id="t-members">{T.members}</h2>
        <div className={styles.scroll}><table className={styles.table}>
          <thead><tr>{[copy.admin.users.cols.name, copy.admin.users.cols.phone, T.since, copy.team.columns.actions].map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{team.map((m) => (
            <tr key={m.id}><td><Link href={`/admin/users/${m.id}`}>{m.name}</Link></td><td><bdi dir="ltr">{toPersianDigits(m.phone)}</bdi></td><td className={styles.muted}>{day.format(m.joined)}</td>
              <td>{m.id === me.id ? <span className={styles.muted}>{copy.ops.user.you}</span> : (
                <form action={teamMember}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="on" value="0" /><Button type="submit" variant="text">{T.remove}<span className="visually-hidden"> — {m.name}</span></Button></form>
              )}</td></tr>
          ))}</tbody>
        </table></div>
      </section>
      <section aria-labelledby="t-add"><h2 id="t-add">{T.add}</h2>
        <form action={teamMember} className={styles.inlineForm}>
          <input type="hidden" name="on" value="1" />
          <Field id="t-phone" label={T.phone} hint={T.phoneHint}><input id="t-phone" name="phone" type="tel" inputMode="tel" dir="ltr" required /></Field>
          <Button type="submit" variant="outline">{T.submit}</Button>
        </form>
      </section>
    </>
  );
}

// F-21.R16: who is on the team, and adding or removing members.
export default function TeamMembersPage() {
  return <TeamPage title={T.title}><Team /></TeamPage>;
}
