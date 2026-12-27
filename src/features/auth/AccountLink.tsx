"use client";
import { useQuery } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { whoAmI } from "./actions";

// «ورود» for visitors, «حساب من» once signed in (fixes «ورود» sending signed-in people back to the homepage).
const noop = () => () => {};

export function AccountLink() {
  const { data } = useQuery({ queryKey: ["me"], queryFn: () => whoAmI(), staleTime: 0 });
  const signedIn = data?.signedIn;
  // Back to where they were after signing in (F-10.R14); the chooser and sign-in itself need no return address. Read
  // after mount (the header is part of every prerendered shell, where the URL isn't known).
  const path = useSyncExternalStore(noop, () => window.location.pathname + window.location.search, () => "/");
  const signIn = path === "/" || path.startsWith("/sign-in") ? "/sign-in" : `/sign-in?next=${encodeURIComponent(path)}`;
  return (
    <Button variant="text" icon="user" href={signedIn ? "/dashboard" : signIn}>
      {signedIn ? copy.common.nav.account : copy.common.nav.signIn}
    </Button>
  );
}
