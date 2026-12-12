import { Link } from 'react-router-dom';
import { ArrowRight, Gavel, Trophy, UserCheck, Users, ShieldCheck } from 'lucide-react';
import { PANDORA_LOGO_SRC } from '../components/TopNav';

const PANELS = [
  {
    to: '/judge',
    title: 'Judge Panel',
    description:
      'Sign in with Google to register as a Judge, enter your 1–10 participant scores, and view published final standings once locked.',
    cta: 'Open Judge Panel',
    icon: Gavel,
    accent: 'text-[#282D78]',
    note: 'Manual organizer verification required',
  },
  {
    to: '/audience',
    title: 'Audience Panel',
    description:
      'Receive real-time alerts when a participant performs and submit your single verified 1–10 vote during the 3-minute window.',
    cta: 'Open Audience Panel',
    icon: Users,
    accent: 'text-[#D92B2B]',
    note: 'Verified account required',
  },
  {
    to: '/participant',
    title: 'Participant Panel',
    description:
      'Register with your verified email to join the performance roster and view your published final score.',
    cta: 'Open Participant Panel',
    icon: UserCheck,
    accent: 'text-[#282D78]',
    note: 'Verified roster account required',
  },
  {
    to: '/leaderboard',
    title: 'Leaderboard',
    description:
      'Browse the live searchable standings sorted by final weighted score with Roll Number and Name.',
    cta: 'View Leaderboard',
    icon: Trophy,
    accent: 'text-[#D92B2B]',
    note: 'Public read-only standings',
  },
];

export function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-12">
      {/* Brand Hero Banner */}
      <section className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col md:flex-row items-center gap-6 sm:gap-10">
        <div className="size-24 sm:size-32 rounded-2xl bg-[#FAFAFC] border border-slate-200/80 p-2.5 flex items-center justify-center shrink-0 shadow-xs">
          <img
            src={PANDORA_LOGO_SRC}
            alt="Pandora Logo"
            className="size-full object-contain"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#282D78]/10 text-[#282D78] text-xs font-bold tracking-wide uppercase mb-3">
            <ShieldCheck className="size-3.5" />
            Poll • Review • Audit Score
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1D1D1F] tracking-tight">
            Pandora Evaluation Platform
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#6E6E73] max-w-2xl leading-relaxed">
            Real-time scoring, live 3-minute audience voting windows, and tamper-resistant weighted results with high-concurrency performance.
          </p>
        </div>
      </section>

      {/* Four Primary Panels */}
      <section aria-labelledby="panels-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2
              id="panels-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight"
            >
              Event Panels
            </h2>
            <p className="text-sm text-[#6E6E73]">
              Select your role to sign in with Google, or open the live Leaderboard.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PANELS.map((panel) => {
            const Icon = panel.icon;
            return (
              <Link
                key={panel.to}
                to={panel.to}
                className="group flex flex-col justify-between bg-white border border-slate-200/90 hover:border-[#282D78]/40 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#282D78]"
              >
                <div>
                  <div className="size-11 rounded-xl bg-[#F5F5F7] border border-slate-200/70 flex items-center justify-center mb-5">
                    <Icon className={`size-5 ${panel.accent}`} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F] mb-2">
                    {panel.title}
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed mb-4">
                    {panel.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <p className="text-xs text-[#6E6E73]">{panel.note}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#282D78] group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                    {panel.cta}
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
