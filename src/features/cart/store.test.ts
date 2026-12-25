import { beforeEach, expect, it } from "vitest";
import { cart } from "./store";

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

it("survives a reload and ignores corrupt storage", () => {
  cart.add("bowl");
  expect(JSON.parse(localStorage.getItem("dastineh_cart")!)).toEqual([{ id: "bowl", qty: 1 }]);
  localStorage.setItem("dastineh_cart", "{not json");
  expect(cart.read()).toEqual([]);
});

it("notifies subscribers", () => {
  let calls = 0;
  const stop = cart.subscribe(() => calls++);
  cart.add("bowl");
  stop();
  cart.add("bowl");
  expect(calls).toBe(1);
});
