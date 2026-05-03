import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  ClipboardCheck,
  FileText,
  Sparkles,
} from "lucide-react";

const Landing = () => {
  const features = [
    {
      title: "Proof of Work",
      description:
        "Students attach screenshots, links, documents, and GitHub commits against completed tasks.",
      icon: ClipboardCheck,
    },
    {
      title: "Contribution Analytics",
      description:
        "Track member-wise progress using task completion, proof approval, attendance, and difficulty.",
      icon: BarChart3,
    },
    {
      title: "AI Summaries",
      description:
        "Generate task plans, meeting summaries, weekly progress updates, and viva questions.",
      icon: Sparkles,
    },
    {
      title: "Supervisor Reports",
      description:
        "Export clean contribution and progress reports for teachers and supervisors.",
      icon: FileText,
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand-100 blur-3xl" />

        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex rounded-full border border-brand-100 bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm"
            >
              Teamwork accountability for university projects
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl"
            >
              Give every team member the credit they actually earned.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600"
            >
              TeamCredis helps student teams manage tasks, submit proof of work,
              track contribution, document meetings, and generate
              supervisor-ready progress reports.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-10 flex flex-col justify-center gap-3 sm:flex-row"
            >
              <Link to="/register" className="btn-primary gap-2">
                Start Project
                <ArrowRight size={18} />
              </Link>

              <Link to="/login" className="btn-secondary">
                Login
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mx-auto mt-16 max-w-5xl"
          >
            <div className="card overflow-hidden p-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Project Workspace</p>
                    <h3 className="mt-1 text-xl font-semibold">
                      Final Year Project Dashboard
                    </h3>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-medium text-emerald-300">
                    Healthy
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {["Tasks Completed", "Proof Approved", "Contribution Score"].map(
                    (item, index) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-white/10 bg-white/5 p-5"
                      >
                        <p className="text-sm text-slate-400">{item}</p>
                        <p className="mt-3 text-3xl font-bold">
                          {index === 0 ? "24" : index === 1 ? "18" : "87%"}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-16">
        <div className="container-shell">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              Core Features
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
              Built for transparent student teamwork.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="card p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Landing;
