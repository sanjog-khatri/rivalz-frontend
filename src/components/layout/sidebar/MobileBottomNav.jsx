"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Search,
  Compass,
  Film,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", icon: Home },
  { href: "/search", icon: Search },
  { href: "/explore", icon: Compass },
  { href: "/reels", icon: Film },
  { href: "/profile", icon: User },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex h-14 w-full
      items-center justify-center border-t bg-background md:hidden">

      <div className="flex w-full max-w-md justify-between px-6">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <Icon
                className={cn(
                  "h-6 w-6",
                  active && "scale-110 stroke-[2.5]"
                )}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
