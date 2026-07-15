"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Newspaper,
  FolderTree,
  Users,
  Megaphone,
  Settings,
  LogOut,
} from "lucide-react";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, minRole: "REPORTER" },
  { href: "/admin/news", label: "News", icon: Newspaper, minRole: "REPORTER" },
  { href: "/admin/categories", label: "Categories", icon: FolderTree, minRole: "EDITOR" },
  { href: "/admin/users", label: "Users", icon: Users, minRole: "ADMIN" },
  { href: "/admin/ads", label: "Advertisements", icon: Megaphone, minRole: "ADMIN" },
  { href: "/admin/settings", label: "Settings", icon: Settings, minRole: "SUPER_ADMIN" },
];

const RANK: Record<string, number> = { REPORTER: 1, EDITOR: 2, ADMIN: 3, SUPER_ADMIN: 4 };

export default function AdminSidebar({
  user,
}: {
  user: { name: string; role: string };
}) {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-ink text-white min-h-screen p-5 hidden md:flex md:flex-col">
      <Link href="/admin" className="text-2xl font-extrabold mb-1">
        T<span className="text-brand">B</span>R
      </Link>
      <p className="text-xs text-gray-400 mb-8">Admin Panel</p>

      <nav className="flex-1 space-y-1">
        {NAV.filter((item) => (RANK[user.role] ?? 0) >= RANK[item.minRole]).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active ? "bg-brand text-white" : "text-gray-300 hover:bg-white/10"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 pt-4 mt-4">
        <p className="text-sm font-semibold">{user.name}</p>
        <p className="text-xs text-gray-400 mb-3">{user.role.replace("_", " ")}</p>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex items-center gap-2 text-sm text-gray-300 hover:text-white"
        >
          <LogOut className="w-4 h-4" /> Sign out
        </button>
      </div>
    </aside>
  );
}
