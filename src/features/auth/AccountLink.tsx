"use client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/Button/Button";
import { copy } from "@/copy";
import { whoAmI } from "./actions";

// «ورود» for visitors, «حساب من» once signed in (fixes «ورود» sending signed-in people back to the homepage).
export function AccountLink() {
  const { data } = useQuery({ queryKey: ["me"], queryFn: () => whoAmI(), staleTime: 0 });
  const signedIn = data?.signedIn;
  return (
    <Button variant="text" icon="user" href={signedIn ? "/dashboard" : "/sign-in"}>
      {signedIn ? copy.common.nav.account : copy.common.nav.signIn}
    </Button>
  );
}
