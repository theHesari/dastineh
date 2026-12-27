"use client";

import { Direction } from "radix-ui";

// Radix reads the reading direction from here (menus, sliders, tabs' arrow keys, scroll areas). Root layout: dir="rtl".
const DirectionProvider = Direction.DirectionProvider;
const useDirection = Direction.useDirection;

export { DirectionProvider, useDirection };
