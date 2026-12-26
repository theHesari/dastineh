"use client";
import { Button } from "@/components/Button/Button";
import { Notice } from "@/components/Notice/Notice";
import { copy } from "@/copy";

// F-20.R2: same calm Notice as 404 and payment; one primary (try again), a text link home.
export function ErrorNotice({ retry }: { retry: () => void }) {
  const e = copy.common.error;
  return (
    <Notice
      illustration="spill"
      title={e.title}
      body={e.body}
      actions={
        <>
          <Button onClick={() => retry()}>{copy.cart.retry}</Button>
          <Button variant="ghost" icon="arrow" href="/">{copy.common.notFound.home}</Button>
        </>
      }
    />
  );
}
