"use client";
import { useCartStore } from "./store";

export const useCart = () => useCartStore((s) => s.lines);
