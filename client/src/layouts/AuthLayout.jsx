import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-shell grid min-h-screen items-center py-10 lg:grid-cols-2 lg:gap-16">
        <section className="hidden lg:block">
          <p className="mb-4 inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
            TeamCredis
          </p>

          <h1 className="max-w-xl text-5xl font-bold tracking-tight text-slate-950">
            Proof-based teamwork for serious student projects.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Manage project tasks, attach proof of work, track contribution, and
            prepare supervisor-ready reports in one clean workspace.
          </p>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-4">
            {["Task Tracking", "Proof Review", "Contribution Score", "AI Reports"].map(
              (item) => (
                <div key={item} className="card p-5">
                  <p className="text-sm font-semibold text-slate-800">{item}</p>
                </div>
              )
            )}
          </div>
        </section>

        <main className="mx-auto w-full max-w-md">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
