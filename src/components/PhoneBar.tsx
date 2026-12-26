import type { ReactNode } from "react";
import { cx } from "../cx";
import { Icon, type IconName } from "./Icon";

export interface PhoneBarProps {
  /** 3 to 5 main views, with one-word labels. */
  items: { id: string; label: string; icon: IconName }[];
  active: string;
  /** Also called for the current tab: go to its start, or scroll to the top. */
  onSelect: (id: string) => void;
  className?: string;
  /** Above the bar, such as a mini player. */
  children?: ReactNode;
}

/** The floating bar that replaces the sidebar on phones. Show it when `usePhone()` is true. */
export function PhoneBar({ items, active, onSelect, className, children }: PhoneBarProps) {
  return (
    <div className={cx("ph-bar-wrap", className)}>
      {children}
      <nav className="ph-bar cx-floating" aria-label="Main">
        {items.map((it) => (
          <button key={it.id} type="button" className="ph-bar__btn" aria-current={active === it.id ? "page" : undefined} onClick={() => onSelect(it.id)}>
            <Icon name={it.icon} size={22} />
            <span>{it.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
