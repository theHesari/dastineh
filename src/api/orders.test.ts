// @vitest-environment node
import { afterAll, expect, it } from "vitest";
import { sql } from "@/db/client";
import { placeOrder } from "./orders";

afterAll(() => sql.end());

it("records an order from the buyer's own address with database prices and the artist's commission (F-09.R12)", async () => {
  const [u] = await sql`insert into users (phone, name) values ('09139990001', 'خریدار آزمایشی') on conflict (phone) do update set name = excluded.name returning id`;
  const [a] = await sql`insert into addresses (user_id, recipient, phone, province, city, street, postal_code)
    values (${u.id}, 'خریدار', '09139990001', 'تهران', 'تهران', 'خیابان ۱', '1234567890') returning id`;
  const id = await placeOrder(u.id, a.id, [{ id: "bowl", qty: 2 }, { id: "missing", qty: 1 }, { id: "kilim", qty: 5 }, { bad: true }]);
  const [o] = await sql`select status, total from orders where id = ${id}`;
  const items = await sql`select work_id, qty, price, commission_pct::float pct from order_items where order_id = ${id} order by work_id`;
  expect(o.status).toBe("awaiting_payment");
  expect(items.map((i) => [i.work_id, i.qty])).toEqual([["bowl", 2], ["kilim", 1]]); // kilim: one left in stock
  expect(items.find((i) => i.work_id === "kilim")?.pct).toBe(4); // Narges is on the Pro plan
  expect(o.total).toBe(items.reduce((t, i) => t + i.price * i.qty, 0));
  expect(await placeOrder(u.id, "not-my-address", [{ id: "bowl", qty: 1 }])).toBeNull();
  // The same basket pressed again reuses the open order (no duplicates).
  expect(await placeOrder(u.id, a.id, [{ id: "kilim", qty: 1 }, { id: "bowl", qty: 2 }])).toBe(id);
  await sql`delete from users where id = ${u.id}`;
});

it("recording a payment takes the pieces out of stock, and refuses when a work no longer has enough (F-21.R8)", async () => {
  const { setOrderStatus } = await import("./adminLists");
  const [u] = await sql`insert into users (phone, name) values ('09139990002', 'خریدار ۲') on conflict (phone) do update set name = excluded.name returning id`;
  const [a] = await sql`insert into addresses (user_id, recipient, phone, province, city, street, postal_code)
    values (${u.id}, 'خریدار', '09139990002', 'تهران', 'تهران', 'خیابان ۲', '1234567890') returning id`;
  const [{ stock }] = await sql`select stock from works where id = 'jug'`;
  const id = (await placeOrder(u.id, a.id, [{ id: "jug", qty: 1 }]))!;
  expect(await setOrderStatus(id, "awaiting_payment", "paid")).toBe(true);
  expect((await sql`select stock from works where id = 'jug'`)[0].stock).toBe(stock - 1);
  const other = (await placeOrder(u.id, a.id, [{ id: "jug", qty: stock }]))!;
  await sql`update works set stock = 0 where id = 'jug'`;
  expect(await setOrderStatus(other, "awaiting_payment", "paid")).toBe(false);
  expect((await sql`select status from orders where id = ${other}`)[0].status).toBe("awaiting_payment");
  await sql`update works set stock = ${stock} where id = 'jug'`;
  await sql`delete from users where id = ${u.id}`;
});
