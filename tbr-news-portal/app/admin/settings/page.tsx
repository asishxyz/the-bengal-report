import { prisma } from "@/lib/prisma";
import SettingsForm from "@/components/admin/SettingsForm";

export default async function AdminSettingsPage() {
  const settings = await prisma.setting.findUnique({ where: { id: "singleton" } });

  return (
    <div>
      <h1 className="text-2xl font-extrabold mb-6">Website Settings</h1>
      <SettingsForm initial={settings} />
    </div>
  );
}
