"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-3xl w-full text-center space-y-10">
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Counseling Tools
          </h1>
          <p className="text-lg text-muted">
            AI-Powered Learning Experiences
          </p>
        </div>

        {/* CCI Section */}
        <div className="bg-surface rounded-2xl p-6 sm:p-8 border border-border shadow-sm text-left space-y-5">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              Career Construction Interview
            </h2>
            <p className="text-sm text-muted mt-1">
              A Life Design Counseling Experience
            </p>
          </div>
          <p className="text-foreground leading-relaxed">
            A guided conversation based on the{" "}
            <strong>Career Construction Interview</strong> developed by Dr. Mark
            Savickas. Through a series of thoughtful questions about your life
            stories, interests, and memories, explore the themes that shape your
            career path.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => router.push("/chat?role=client")}
              className="px-5 py-2.5 bg-primary text-white rounded-xl font-medium hover:bg-primary-light transition-colors cursor-pointer text-sm"
            >
              I&apos;m exploring my career
            </button>
            <button
              onClick={() => router.push("/chat?role=student")}
              className="px-5 py-2.5 bg-surface text-foreground rounded-xl font-medium border border-border hover:bg-surface-alt transition-colors cursor-pointer text-sm"
            >
              I&apos;m a student
            </button>
            <button
              onClick={() => router.push("/chat?role=practitioner")}
              className="px-5 py-2.5 bg-surface text-foreground rounded-xl font-medium border border-border hover:bg-surface-alt transition-colors cursor-pointer text-sm"
            >
              I&apos;m a practitioner
            </button>
          </div>
        </div>

        {/* NCE Section */}
        <div className="bg-surface rounded-2xl p-6 sm:p-8 border border-border shadow-sm text-left space-y-5">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              NCE Study Buddy
            </h2>
            <p className="text-sm text-muted mt-1">
              National Counselor Exam Prep
            </p>
          </div>
          <p className="text-foreground leading-relaxed">
            An AI study partner to help you prepare for the{" "}
            <strong>National Counselor Exam (NCE)</strong>. Review key concepts,
            take practice quizzes, and get explanations across all 8 CACREP
            content areas.
          </p>
          <button
            onClick={() => router.push("/nce")}
            className="px-5 py-2.5 bg-primary text-white rounded-xl font-medium hover:bg-primary-light transition-colors cursor-pointer text-sm"
          >
            Start Studying
          </button>
        </div>

        <p className="text-xs text-muted">
          Built for graduate students in Mental Health Counseling
        </p>
      </div>
    </main>
  );
}
