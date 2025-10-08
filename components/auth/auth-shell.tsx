"use client"

import type { ReactNode } from "react"

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden">
      {/* Background layer */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Deep backdrop (blue gradient instead of flat) */}
        <div className="absolute inset-0 [background:linear-gradient(180deg,oklch(92%_0.06_245)_0%,oklch(86%_0.08_245)_40%,oklch(82%_0.09_245)_100%)]" />
        {/* Soft grid with slightly clearer visibility */}
        <div className="absolute inset-0 opacity-[0.12] [background:radial-gradient(circle_at_1px_1px,theme(colors.black/35)_1px,transparent_1px)] [background-size:24px_24px]" />
        {/* Rust + Blue blobs with tuned opacity */}
        <div
          className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-35 animate-float-slow"
          style={{ background: "radial-gradient(60% 60% at 50% 50%, var(--brand-rust) 0%, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl opacity-35 animate-float-slower"
          style={{ background: "radial-gradient(60% 60% at 50% 50%, var(--brand-blue) 0%, transparent 70%)" }}
        />
        {/* Vignette to frame the form */}
        <div className="absolute inset-0 bg-[radial-gradient(1000px_500px_at_50%_-10%,theme(colors.white/10),transparent)] [mask-image:radial-gradient(65%_60%_at_50%_30%,#000_35%,transparent_75%)]" />
      </div>

      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-lg">
          <header className="mb-8 text-center animate-in fade-in-10 duration-700">
            <h1 className="h-display text-4xl md:text-5xl tracking-tight text-[color:var(--brand-ink)]">{title}</h1>
            {subtitle ? <p className="mt-3 text-sm md:text-base text-[color:var(--text-muted)]">{subtitle}</p> : null}
          </header>

          <div className="relative">
            {/* Slightly stronger card surface and shadow */}
            <div className="rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] shadow-[0_12px_50px_-12px_rgba(0,0,0,0.30)] backdrop-blur-md animate-card-pop">
              <div className="p-6 md:p-8">{children}</div>
            </div>
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(80%_40%_at_50%_0%,var(--brand-blue)/28_0%,transparent_70%)] blur-xl" />
          </div>
        </div>
      </section>

      <style jsx global>{`
        :root{
          --brand-blue: oklch(58% 0.15 248);
          --brand-rust: oklch(60% 0.12 35);
          --brand-ink: oklch(20% 0.02 250);
          --bg-page: oklch(86% 0.08 245);
          --card-bg: white;
          --card-border: oklch(76% 0.02 250);
          /* Stronger input border for contrast */
          --input-border: oklch(70% 0.03 250);
          --text-muted: oklch(45% 0.02 250);
        }
        .animate-card-pop{ animation: cardPop .6s cubic-bezier(.2,.9,.25,1) both }
        @keyframes cardPop{
          0%{ transform: translateY(8px) scale(.98); opacity: 0 }
          100%{ transform: translateY(0) scale(1); opacity: 1 }
        }
        .animate-float-slow{ animation: float 10s ease-in-out infinite }
        .animate-float-slower{ animation: float 14s ease-in-out infinite reverse }
        @keyframes float{
          0%,100%{ transform: translateY(0) translateX(0) }
          50%{ transform: translateY(-12px) translateX(8px) }
        }
      `}</style>
    </main>
  )
}
