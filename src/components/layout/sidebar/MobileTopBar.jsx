"use client";

import { PlusSquare } from "lucide-react";

export default function MobileTopBar() {
  return (
    <header className="fixed top-0 left-0 z-50 flex h-14 w-full
      items-center justify-between border-b bg-background px-4 md:hidden">

      <h1 className="text-xl font-semibold">Instagram</h1>

      <button>
        <PlusSquare className="h-6 w-6" />
      </button>
    </header>
  );
}
