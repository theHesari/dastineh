// @vitest-environment node
import { afterAll, beforeEach, expect, it } from "vitest";
import { sql } from "@/db/client";
import { getVerification, requestVerification, setVerification } from "./verification";

beforeEach(async () => {
  await sql`delete from verifications where artist_id = 'fatemeh'`;
  await sql`update artists set verified = false where id = 'fatemeh'`;
});
afterAll(async () => {
  await sql`delete from verifications where artist_id = 'fatemeh'`;
  await sql`update artists set verified = false where id = 'fatemeh'`;
  await sql.end();
});

const verified = async () => (await sql`select verified from artists where id = 'fatemeh'`)[0].verified;

it("an artist requests once; asking again while open changes nothing", async () => {
  expect(await getVerification("fatemeh")).toBeNull();
  expect(await requestVerification("fatemeh")).toMatchObject({ status: "requested" });
  await setVerification("fatemeh", "reviewing");
  expect(await requestVerification("fatemeh")).toMatchObject({ status: "reviewing" });
});

it("only approval grants the badge; declining or withdrawing removes it", async () => {
  await requestVerification("fatemeh");
  await setVerification("fatemeh", "approved");
  expect(await verified()).toBe(true);
  await setVerification("fatemeh", "declined", "نمونه با عکس‌ها یکی نبود.");
  expect(await verified()).toBe(false);
  expect(await getVerification("fatemeh")).toMatchObject({ status: "declined", reason: "نمونه با عکس‌ها یکی نبود." });
});

it("after a decline the artist may request again", async () => {
  await requestVerification("fatemeh");
  await setVerification("fatemeh", "declined", "x");
  expect(await requestVerification("fatemeh")).toMatchObject({ status: "requested", reason: null });
});

it("a decision made from a stale screen changes nothing", async () => {
  await requestVerification("fatemeh");
  await setVerification("fatemeh", "approved", undefined, undefined, "requested");
  await setVerification("fatemeh", "reviewing", undefined, undefined, "requested"); // screen still showed "requested"
  expect(await getVerification("fatemeh")).toMatchObject({ status: "approved" });
  expect(await verified()).toBe(true);
});

it("parallel team decisions leave artist and verification consistent", async () => {
  await requestVerification("fatemeh");
  await Promise.all([setVerification("fatemeh", "approved"), setVerification("fatemeh", "declined", "x")]);
  const v = await getVerification("fatemeh");
  expect(await verified()).toBe(v?.status === "approved");
});
