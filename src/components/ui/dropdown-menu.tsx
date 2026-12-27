"use client";

import { CheckIcon, ChevronRightIcon } from "lucide-react";
import { DropdownMenu as Menu } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { checkRow, checkSlot, menuLabel, menuPanel, menuRow, menuRule } from "./menu-styles";

const DropdownMenu = (props: ComponentProps<typeof Menu.Root>) => <Menu.Root data-slot="dropdown-menu" {...props} />;
const DropdownMenuTrigger = (props: ComponentProps<typeof Menu.Trigger>) => <Menu.Trigger data-slot="dropdown-menu-trigger" {...props} />;
const DropdownMenuGroup = (props: ComponentProps<typeof Menu.Group>) => <Menu.Group data-slot="dropdown-menu-group" {...props} />;
const DropdownMenuRadioGroup = (props: ComponentProps<typeof Menu.RadioGroup>) => <Menu.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
const DropdownMenuSub = (props: ComponentProps<typeof Menu.Sub>) => <Menu.Sub data-slot="dropdown-menu-sub" {...props} />;

// align="start" = the inline start, i.e. the menu's right edge lines up with the trigger's in RTL.
function DropdownMenuContent({ className, align = "start", sideOffset = 4, ...props }: ComponentProps<typeof Menu.Content>) {
  return (
    <Menu.Portal>
      <Menu.Content
        data-slot="dropdown-menu-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(menuPanel, "max-h-(--radix-dropdown-menu-content-available-height) overflow-y-auto", className)}
        {...props}
      />
    </Menu.Portal>
  );
}

function DropdownMenuItem({ className, variant = "default", ...props }: ComponentProps<typeof Menu.Item> & { variant?: "default" | "destructive" }) {
  return <Menu.Item data-slot="dropdown-menu-item" data-variant={variant} className={cn(menuRow, "data-[variant=destructive]:text-error", className)} {...props} />;
}

function DropdownMenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof Menu.CheckboxItem>) {
  return (
    <Menu.CheckboxItem data-slot="dropdown-menu-checkbox-item" className={cn(checkRow, className)} {...props}>
      <span className={checkSlot}>
        <Menu.ItemIndicator><CheckIcon strokeWidth={1.5} aria-hidden /></Menu.ItemIndicator>
      </span>
      {children}
    </Menu.CheckboxItem>
  );
}

function DropdownMenuRadioItem({ className, children, ...props }: ComponentProps<typeof Menu.RadioItem>) {
  return (
    <Menu.RadioItem data-slot="dropdown-menu-radio-item" className={cn(checkRow, className)} {...props}>
      <span className={checkSlot}>
        <Menu.ItemIndicator><CheckIcon strokeWidth={1.5} aria-hidden /></Menu.ItemIndicator>
      </span>
      {children}
    </Menu.RadioItem>
  );
}

function DropdownMenuLabel({ className, ...props }: ComponentProps<typeof Menu.Label>) {
  return <Menu.Label data-slot="dropdown-menu-label" className={cn(menuLabel, className)} {...props} />;
}

function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof Menu.Separator>) {
  return <Menu.Separator data-slot="dropdown-menu-separator" className={cn(menuRule, className)} {...props} />;
}

// The sub-menu chevron points to the inline end: right in LTR, mirrored to the left in RTL.
function DropdownMenuSubTrigger({ className, children, ...props }: ComponentProps<typeof Menu.SubTrigger>) {
  return (
    <Menu.SubTrigger data-slot="dropdown-menu-sub-trigger" className={cn(menuRow, "data-open:bg-cream", className)} {...props}>
      {children}
      <ChevronRightIcon className="ms-auto rtl:rotate-180" strokeWidth={1.5} aria-hidden />
    </Menu.SubTrigger>
  );
}

function DropdownMenuSubContent({ className, ...props }: ComponentProps<typeof Menu.SubContent>) {
  return (
    <Menu.Portal>
      <Menu.SubContent data-slot="dropdown-menu-sub-content" className={cn(menuPanel, className)} {...props} />
    </Menu.Portal>
  );
}

export {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent,
  DropdownMenuSubTrigger, DropdownMenuTrigger,
};
