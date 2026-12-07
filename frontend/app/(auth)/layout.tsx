import { NexoraLockup } from "@/components/ui/nexora-logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[hsl(220,20%,97%)] dark:bg-[hsl(228,39%,7%)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Brand lockup */}
        <div className="flex justify-center mb-8">
          <NexoraLockup />
        </div>

        {/* Auth card */}
        <div className="bg-white dark:bg-[hsl(228,32%,10%)] rounded-2xl shadow-sm border border-[hsl(var(--border))] p-8">
          {children}
        </div>

        {/* Footer tagline */}
        <p className="text-center text-xs text-[hsl(var(--muted-foreground))] mt-6">
          © {new Date().getFullYear()} Nexora. All rights reserved.
        </p>
      </div>
    </div>
  );
}
