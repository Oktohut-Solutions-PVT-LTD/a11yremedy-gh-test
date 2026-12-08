"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// The planted behaviours, attached once the page has loaded.
export default function ShopBehaviour() {
  const router = useRouter();
  useEffect(() => {
    const byId = (id: string) => document.getElementById(id);
    // Single-key shortcuts: "s" jumps to search, "?" opens help.
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select") || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "s") {
        e.preventDefault();
        byId("q")?.focus();
      }
      if (e.key === "?") {
        const help = byId("help");
        if (help) help.hidden = false;
      }
    };
    // Focus on "Offers" takes you to another page.
    const onFocus = () => router.push("/");
    // Choosing a sort order sends the form at once.
    const onSort = () => (byId("sorting") as HTMLFormElement | null)?.submit();
    // Ticking the box opens a new window.
    const onNews = () => window.open("/");

    document.addEventListener("keydown", onKey);
    byId("promo")?.addEventListener("focus", onFocus);
    byId("sort")?.addEventListener("change", onSort);
    byId("news")?.addEventListener("change", onNews);
    return () => {
      document.removeEventListener("keydown", onKey);
      byId("promo")?.removeEventListener("focus", onFocus);
      byId("sort")?.removeEventListener("change", onSort);
      byId("news")?.removeEventListener("change", onNews);
    };
  }, [router]);
  return null;
}
