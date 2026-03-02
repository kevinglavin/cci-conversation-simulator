"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Career Construction Interview
          </h1>
          <p className="text-lg text-muted">
            A Life Design Counseling Experience
          </p>
        </div>

        <div className="bg-surface rounded-2xl p-6 sm:p-8 border border-border shadow-sm text-left space-y-4">
          <p className="text-foreground leading-relaxed">
            Welcome. This is a guided conversation based on the{" "}
            <strong>Career Construction Interview</strong> developed by Dr. Mark
            Savickas. Through a series of thoughtful questions about your life
            stories, interests, and memories, we will explore the themes that
            shape your career path.
          </p>
          <p className="text-muted leading-relaxed">
            The conversation takes about 30-45 minutes. There are no right or
            wrong answers — just share what comes to mind. Your responses will be
            woven together into a narrative portrait that may be useful to you.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-muted">Who are you?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => router.push("/chat?role=client")}
              className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-light transition-colors cursor-pointer"
            >
              I&apos;m exploring my career
            </button>
            <button
              onClick={() => router.push("/chat?role=student")}
              className="px-6 py-3 bg-surface text-foreground rounded-xl font-medium border border-border hover:bg-surface-alt transition-colors cursor-pointer"
            >
              I&apos;m a student learning the CCI
            </button>
            <button
              onClick={() => router.push("/chat?role=practitioner")}
              className="px-6 py-3 bg-surface text-foreground rounded-xl font-medium border border-border hover:bg-surface-alt transition-colors cursor-pointer"
            >
              I&apos;m a career practitioner
            </button>
          </div>
        </div>

        <p className="text-xs text-muted">
          Based on the work of Dr. Mark Savickas &bull; Career Construction
          Theory
        </p>
      </div>
    </main>
  );
}
