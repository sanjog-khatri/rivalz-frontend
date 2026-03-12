"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"; // ← added useRouter
import { cn } from "@/lib/utils";
import {
  Home,
  Swords,
  PlusSquare,
  Vote,
  Trophy,
  Bell,
  User,
  LogOut, // ← changed from Menu to LogOut
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import NotificationsPanel from "@/components/notification/NotificationsPanel";
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  arrow,
  useDismiss,
  useInteractions,
  useClick,
} from "@floating-ui/react";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Quests", href: "/quests", icon: Swords },
  { label: "Create", href: "/create", icon: PlusSquare },
  { label: "My Battles", href: "/battles", icon: Vote },
  { label: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Profile", href: "/profile", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter(); // ← added for redirection after logout
  const [openNotifications, setOpenNotifications] = useState(false);
  const [user, setUser] = useState(null);

  const arrowRef = useRef(null);

  const { refs, floatingStyles, context } = useFloating({
    open: openNotifications,
    onOpenChange: setOpenNotifications,
    placement: "right-start",
    middleware: [
      offset(16),
      flip({ padding: 16 }),
      shift(),
      arrow({ element: arrowRef, padding: 10 }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const click = useClick(context);
  const dismiss = useDismiss(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss]);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Failed to parse stored user", err);
        localStorage.removeItem("user");
      }
    }
  }, []);

  // Handle real username & faction
  const handleText = user?.username
    ? `@${user.username.toLowerCase().replace(/\s+/g, "_")}`
    : "@faction";

  const factionName = user?.faction?.name || "Faction";
  const avatarSrc = user?.avatar || "/avatars/default-1.png";

  // Logout handler
  const handleLogout = () => {
    // Optional: show confirmation
    if (confirm("Are you sure you want to sign out?")) {
      localStorage.removeItem("user");     // Clear stored user
      // localStorage.removeItem("token"); // if you store token separately
      router.push("/auth");               // Redirect to login page
      // Optional: router.refresh() if you want to force re-render
    }
  };

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-20 lg:w-64 flex-col border-r bg-background px-2 py-4 md:flex">
      {/* Logo */}
      <div className="mb-4 flex justify-center lg:justify-start px-3 text-2xl font-semibold">
        <span className="hidden lg:block">RIvALZ</span>
        <span className="lg:hidden">Rz</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col justify-center gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.href && pathname === item.href;

          if (item.label === "Notifications") {
            return (
              <button
                key={item.label}
                ref={refs.setReference}
                {...getReferenceProps()}
                className={cn(
                  "relative flex items-center gap-4 rounded-lg px-3 py-2 transition hover:bg-muted justify-center lg:justify-start",
                  openNotifications && "bg-muted/80"
                )}
              >
                <Bell className="h-6 w-6" />
                <span className="absolute right-3 top-2 h-2 w-2 rounded-full bg-red-500" />
                <span className="hidden lg:block">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-4 rounded-lg px-3 py-2 transition hover:bg-muted justify-center lg:justify-start",
                active && "bg-muted font-semibold"
              )}
            >
              <Icon className={cn("h-6 w-6", active && "scale-110 stroke-[2.5]")} />
              <span className="hidden lg:block">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Notifications panel */}
      {openNotifications && (
        <NotificationsPanel
          context={context}
          getFloatingProps={getFloatingProps}
          floatingStyles={floatingStyles}
          refs={refs}
          arrowRef={arrowRef}
        />
      )}

      {/* Bottom: Faction + username + Sign Out */}
      <div className="mt-auto flex flex-col gap-3 border-t pt-4">
        <Link
          href="/profile"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-muted",
            pathname === "/profile" && "bg-muted"
          )}
        >
          <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border border-border">
            <img src={avatarSrc} alt="User avatar" className="h-full w-full object-cover" />
          </div>

          <div className="hidden flex-col lg:flex">
            <span className="font-medium leading-tight">{factionName}</span>
            <span className="text-xs text-muted-foreground leading-tight">{handleText}</span>
          </div>
        </Link>

        {/* Sign Out button */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center lg:justify-start gap-4 rounded-lg px-3 py-2 hover:bg-muted text-destructive hover:text-destructive/90 transition-colors"
        >
          <LogOut className="h-6 w-6" />
          <span className="hidden lg:block">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}