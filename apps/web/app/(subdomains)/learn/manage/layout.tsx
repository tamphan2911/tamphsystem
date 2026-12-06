import { AdminNav } from "@/sites/learn/components/AdminNav";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";

export default async function LearnManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireLearnAdmin();
  return (
    <div className="learn-admin grid min-w-0 gap-5 pb-12 lg:grid-cols-[11.5rem_minmax(0,1fr)] lg:gap-7">
      <aside className="border-b border-learn-border pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-4">
        <AdminNav />
      </aside>
      <div className="min-w-0 space-y-5">{children}</div>
    </div>
  );
}
