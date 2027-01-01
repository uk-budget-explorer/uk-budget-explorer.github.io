import React from 'react';

interface PageIntroProps {
  h1: string;
  intro: string;
}

export const PageIntro: React.FC<PageIntroProps> = ({ h1, intro }) => (
  <section className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 sm:p-8">
    <p className="text-xs uppercase tracking-wide text-blue-300 font-semibold">
      Independent UK public-finance explorer · Published data
    </p>
    <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">{h1}</h1>
    <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">{intro}</p>
  </section>
);
