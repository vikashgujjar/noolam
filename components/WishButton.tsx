"use client";

import type { Item } from "@/lib/data";
import { Icon } from "./Icons";
import { useStore } from "./Store";

export function WishButton({ item, className = "", size = 18 }: { item: Item; className?: string; size?: number }) {
  const { isWished, toggleWish } = useStore();
  const on = isWished(item.id);
  return (
    <button type="button" className={`wish ${className}`} aria-pressed={on} aria-label={`Save ${item.name} to wishlist`} onClick={() => toggleWish(item)}>
      <Icon name="heart" size={size} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
