"use client";

import { useState } from "react";
import LogoForm from "../src/components/LogoForm";
import LogoResult from "../src/components/LogoResult";
import Header from "../src/components/Header";
import { LogoRequest, LogoResult as ILogoResult } from "../src/lib/types";

export default function Home() {
  const [result, setResult] = useState<ILogoResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate(req: LogoRequest) {
  setLoading(true);
  setError(null);
  setResult(null);

  try {
  // Mock generation
  await new Promise(resolve => setTimeout(resolve, 2000));
  const mockResult: ILogoResult = {
  id: `logo-${Date.now()}`,
  url: "https://via.placeholder.com/300x300?text=Your+Mock+Logo",
  prompt: req.prompt,
  createdAt: new Date().toISOString(),
  };
  setResult(mockResult);
  } catch (err) {
  setError("Mock generation failed");
  } finally {
  setLoading(false);
  }
  }

  function handleReset() {
  setResult(null);
  setError(null);
  }

  return (
  <main className="min-h-screen flex flex-col">
  <Header />

  <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
  {!result ? (
  <div className="w-full max-w-2xl animate-fade-in">
  {/* Hero */}
  <div className="text-center mb-12">
  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-white/50 mb-6">
  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-fast"></span>
  Powered by Gemini Flash · Fast & Affordable
  </div>
  <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
  Your brand,{" "}
  <span className="bg-gradient-to-r from-brand-400 to-purple-400 bg-clip-text text-transparent">
  designed by AI
  </span>
  </h1>
  <p className="text-white/50 text-lg max-w-lg mx-auto">
  Describe your company, choose a style, and get a professional logo concept in seconds.
  </p>
  </div>

  <LogoForm onSubmit={handleGenerate} loading={loading} />

  {error && (
  <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center animate-slide-up">
  {error}
  </div>
  )}
  </div>
  ) : (
  <LogoResult result={result} onReset={handleReset} />
  )}
  </div>

  <footer className="text-center py-6 text-white/20 text-xs">
  AI Logo Generator · Built with Next.js & Gemini
  </footer>
  </main>
  );
}