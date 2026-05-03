import { BarChart3, ClipboardCheck, FolderKanban, Users } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Active Projects",
      value: "0",
      icon: FolderKanban,
    },
    {
      title: "Assigned Tasks",
      value: "0",
      icon: ClipboardCheck,
    },
    {
      title: "Team Members",
      value: "0",
      icon: Users,
    },
    {
      title: "Contribution Score",
      value: "0%",
      icon: BarChart3,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-shell py-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-brand-600">Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Welcome to TeamCredis
          </h1>
          <p className="mt-3 text-slate-600">
            Your project workspace, tasks, proof submissions, and contribution
            analytics will appear here.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div key={stat.title} className="card p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon size={22} />
                </div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>
                <p className="mt-2 text-3xl font-bold text-slate-950">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-slate-950">
              Recent Activity
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              No activity yet. Once you create a project, task and proof
              updates will be shown here.
            </p>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold text-slate-950">
              Next Step
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Authentication will be connected next, then project workspace
              creation will be added.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
