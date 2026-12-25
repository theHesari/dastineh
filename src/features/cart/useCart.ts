"use client";
import { useSyncExternalStore } from "react";
import { cart } from "./store";

export const useCart = () => useSyncExternalStore(cart.subscribe, cart.read, cart.serverSnapshot);
