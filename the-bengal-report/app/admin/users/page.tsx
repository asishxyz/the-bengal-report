import { prisma } from "@/lib/prisma";
import UserManager from "@/components/admin/UserManager";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
  });

  return (
    <div>
      <h1 className="text-2xl font-extrabold mb-6">Users</h1>
      <UserManager
        initialUsers={users.map((u) => ({ ...u, createdAt: u.createdAt.toISOString() }))}
      />
    </div>
  );
}
