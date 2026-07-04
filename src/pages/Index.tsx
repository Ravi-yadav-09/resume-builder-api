
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileText, Download, User, Briefcase, Sparkles, Shield, Clock } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.12),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.12),_transparent_30%),linear-gradient(180deg,_#f8fbff,_#ffffff)]">
      <div className="relative overflow-hidden">
        <div className="absolute -left-20 top-16 w-72 h-72 rounded-full bg-blue-300 blur-3xl opacity-30" />
        <div className="absolute right-0 top-24 w-96 h-96 rounded-full bg-purple-300 blur-3xl opacity-25" />
        <div className="absolute bottom-0 left-1/2 w-80 h-80 rounded-full bg-emerald-300 blur-3xl opacity-20 -translate-x-1/2" />

        <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr,0.95fr] items-center max-w-7xl w-full">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/95 py-2 px-3 shadow-sm ring-1 ring-slate-200 backdrop-blur">
                <FileText className="w-4 h-4 text-sky-600" />
                <span className="text-xs font-semibold text-slate-700">Fast resume generation for every role</span>
              </div>

              <div className="space-y-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
                  Build a polished resume that stands out — without the stress.
                </h1>
                <p className="max-w-xl sm:max-w-2xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-600">
                  Fill in your details, choose a professional layout, and export a crisp PDF in seconds. Designed for fast editing, clean presentation, and recruiter-ready results.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
                <div className="rounded-3xl border border-slate-200 bg-white/95 p-3 sm:p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-3 text-slate-700">
                    <span className="text-sm font-semibold">Template preview</span>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] uppercase text-slate-600">Modern</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    Use the clean layout for a sharp, readable resume that works for creative and corporate roles.
                  </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white/95 p-3 sm:p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-3 text-slate-700">
                    <span className="text-sm font-semibold">PDF export</span>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] uppercase text-slate-600">One click</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    Download a crisp printable resume with preserved layout, embedded fonts, and clean page breaks.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link to="/resume-builder" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full rounded-full px-8 py-3 sm:px-10 sm:py-4 bg-gradient-to-r from-sky-600 to-violet-600 hover:from-sky-700 hover:to-violet-700 shadow-lg shadow-sky-500/20">
                    Start Building Your Resume
                  </Button>
                </Link>
                <div className="rounded-full bg-slate-100 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200 text-center sm:text-left">
                  No account needed • Free forever • Auto-save enabled
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-100/80 p-4 ring-1 ring-slate-200">
                  <p className="text-sm font-semibold text-slate-800">ATS friendly</p>
                  <p className="mt-1.5 text-sm text-slate-500">Clean structure and well-defined sections for recruiter systems.</p>
                </div>
                <div className="rounded-3xl bg-slate-100/80 p-4 ring-1 ring-slate-200">
                  <p className="text-sm font-semibold text-slate-800">Quick editing</p>
                  <p className="mt-1.5 text-sm text-slate-500">Easily update your profile, experience, projects, and skills on the fly.</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-slate-100 p-5 sm:p-7 shadow-2xl shadow-slate-200/60">
              <div className="absolute inset-x-0 top-0 h-14 rounded-t-[2rem] bg-gradient-to-r from-sky-500 via-violet-500 to-emerald-500 opacity-10" />
              <div className="relative space-y-5 sm:space-y-6">
                <div className="rounded-3xl bg-slate-950/95 p-5 text-white shadow-lg">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Resume Builder</p>
                      <h2 className="mt-3 text-2xl font-semibold">Live preview & smart sections</h2>
                    </div>
                    <div className="inline-flex rounded-3xl bg-slate-800 px-3 py-2 text-xs uppercase text-slate-300">Fast edit</div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <div className="flex items-center gap-3 text-slate-900">
                      <User className="w-5 h-5 text-sky-600" />
                      <span className="text-sm font-semibold">Personal & contact data</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-500">Quickly add name, contact, summary, and profile links.</p>
                  </div>
                  <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <div className="flex items-center gap-3 text-slate-900">
                      <Briefcase className="w-5 h-5 text-purple-600" />
                      <span className="text-sm font-semibold">Work history & skills</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-500">Organize experience, education, projects, and expertise cleanly.</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <div className="flex items-center gap-3 text-slate-900">
                      <Download className="w-5 h-5 text-emerald-600" />
                      <span className="text-sm font-semibold">PDF-ready export</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-500">One-click download for a printable resume that looks polished on paper.</p>
                  </div>
                  <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <div className="flex items-center gap-3 text-slate-900">
                      <Sparkles className="w-5 h-5 text-emerald-600" />
                      <span className="text-sm font-semibold">Modern presentation</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-500">Choose from polished templates to match your style and industry.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-[1.75rem] bg-slate-950/95 p-4 sm:p-5 text-white ring-1 ring-white/10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Trusted by fast movers</p>
                    <h3 className="mt-2 text-lg sm:text-xl font-semibold">Launch your resume fast</h3>
                  </div>
                  <div className="rounded-full bg-slate-800 px-3 py-1.5 text-[10px] uppercase text-slate-300">Trusted</div>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Crafted for professionals who want a sleek, recruiter-friendly resume in minutes. No fluff, no account required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
