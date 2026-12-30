import { Card } from "@/components/ui/card";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-5 py-12">
      <Card>{children}</Card>
    </div>
  );
}
