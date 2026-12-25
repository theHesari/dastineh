"use server";
import { revalidatePath } from "next/cache";
import { getArtistForUser } from "@/api/artists";
import { requestVerification } from "@/api/verification";
import { requireUser } from "@/features/auth/session";

// F-13.R2: the artist comes from the session; the team moves it on from here (F-18).
export async function askForVerification() {
  const user = await requireUser("/dashboard");
  const artist = await getArtistForUser(user.id);
  if (!artist) return;
  await requestVerification(artist.id);
  revalidatePath("/dashboard");
}
