"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createUser, updateUserRole, toggleUserActive } from "@/actions/users";

type Usr = {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
};

const ROLES = ["REPORTER", "EDITOR", "ADMIN", "SUPER_ADMIN"];

export default function UserManager({ initialUsers }: { initialUsers: Usr[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("REPORTER");
  const [error, setError] = useState("");
  const [, startTransition] = useTransition();

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    startTransition(async () => {
      try {
        await createUser({ name, email, password, role: role as any });
        setName("");
        setEmail("");
        setPassword("");
        router.refresh();
      } catch (e: any) {
        setError(e.message);
      }
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form onSubmit={handleCreate} className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 h-fit">
        <h3 className="font-semibold text-sm">Add User</h3>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
        <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Temporary password" minLength={8} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
        <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm">
          {ROLES.map((r) => (
            <option key={r} value={r}>{r.replace("_", " ")}</option>
          ))}
        </select>
        <button type="submit" className="w-full rounded-lg bg-brand text-white py-2 text-sm font-semibold">
          Create User
        </button>
        {error && <p className="text-red-500 text-xs">{error}</p>}
      </form>

      <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {initialUsers.map((u) => (
          <div key={u.id} className="flex items-center justify-between p-4 gap-3">
            <div>
              <p className="font-semibold text-sm">{u.name}</p>
              <p className="text-xs text-gray-400">{u.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                defaultValue={u.role}
                onChange={(e) => startTransition(async () => { await updateUserRole(u.id, e.target.value); router.refresh(); })}
                className="rounded-lg border border-gray-200 px-2 py-1.5 text-xs"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r.replace("_", " ")}</option>
                ))}
              </select>
              <button
                onClick={() => startTransition(async () => { await toggleUserActive(u.id); router.refresh(); })}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full ${u.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}
              >
                {u.isActive ? "Active" : "Disabled"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
