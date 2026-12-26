import { beforeEach, expect, it } from "vitest";
import { cart, useCartStore } from "./store";

beforeEach(() => cart.clear());

it("adds, bumps, sets and removes lines", () => {
  cart.add("bowl");
  cart.add("bowl");
  cart.add("candle");
  expect(cart.read()).toEqual([{ id: "bowl", qty: 2 }, { id: "candle", qty: 1 }]);
  cart.setQty("bowl", 150);
  expect(cart.read()[0].qty).toBe(99);
  cart.setQty("bowl", 0);
  expect(cart.read()[0].qty).toBe(1);
  cart.remove("candle");
  expect(cart.read()).toEqual([{ id: "bowl", qty: 1 }]);
});

it("adds a chosen quantity on top of what is there, capped at 99 (Review Focus 5)", () => {
  cart.add("bowl", 3);
  cart.add("bowl", 2);
  expect(cart.read()).toEqual([{ id: "bowl", qty: 5 }]);
  cart.add("bowl", 98);
  expect(cart.read()[0].qty).toBe(99);
});

it("persists to localStorage", () => {
  cart.add("bowl");
  expect(JSON.parse(localStorage.getItem("dastineh_cart")!).state.lines).toEqual([{ id: "bowl", qty: 1 }]);
});

it("cleans what it reads back: clamps, merges duplicates, drops junk", async () => {
  localStorage.setItem("dastineh_cart", JSON.stringify({
    state: { lines: [{ id: "bowl", qty: 0 }, { id: "bowl", qty: 1000 }, { id: 7, qty: 1 }, { id: "cup", qty: -3 }, "x"] },
    version: 0,
  }));
  await useCartStore.persist.rehydrate();
  expect(cart.read()).toEqual([{ id: "bowl", qty: 99 }, { id: "cup", qty: 1 }]);
  localStorage.setItem("dastineh_cart", "{not json");
  await useCartStore.persist.rehydrate();
  expect(Array.isArray(cart.read())).toBe(true);
});
