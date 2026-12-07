import Link from "next/link";
import { NexoraLogo } from "@/components/ui/nexora-logo";

export default function Home() {
  return (
    <main className="min-h-screen bg-[hsl(228,39%,7%)] flex flex-col items-center justify-center p-6">
      {/* Hero */}
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="flex justify-center">
          <NexoraLogo size={56} wordmark />
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            Asset Intelligence,{" "}
            <span className="nexora-gradient-text">Elevated</span>
          </h1>
          <p className="text-lg text-white/50 max-w-lg mx-auto leading-relaxed">
            Nexora gives your organisation complete visibility and control
            over every asset, from registration through retirement.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold text-white nexora-gradient hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/20"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold text-white/80 bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 transition-colors"
          >
            Create account
          </Link>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-2 justify-center pt-4">
          {[
            "Asset Lifecycle",
            "Role-based Access",
            "Audit Trails",
            "Real-time Alerts",
            "Multi-location",
            "On-chain Tokenisation",
          ].map((f) => (
            <span
              key={f}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.06] text-white/50 border border-white/[0.08]"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-xs text-white/20">
        © {new Date().getFullYear()} Nexora. All rights reserved.
      </footer>
    </main>
  );
}
