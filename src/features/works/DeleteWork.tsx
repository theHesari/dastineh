"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { confirmAction } from "@/features/feedback/confirm";
import { toast } from "@/features/feedback/toast";
import { deleteWork } from "./editActions";

// F-12.R24: «حذف این کار» under the edit form — asks first, then removes, says so and goes back to «حساب من».
export function DeleteWork({ workId }: { workId: string }) {
  const E = copy.artist.edit;
  const router = useRouter();
  const [pending, start] = useTransition();
  const remove = async () => {
    if (!(await confirmAction({ title: E.confirm, body: E.confirmBody, confirm: E.confirmYes }))) return;
    start(async () => {
      if (await deleteWork(workId)) toast(E.removed);
      router.push("/dashboard");
    });
  };
  return <Button variant="secondary" onClick={remove} disabled={pending}>{E.remove}</Button>;
}
