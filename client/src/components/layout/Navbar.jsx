import { Link, NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const Navbar = () => {
  const navItems = [
    { label: "Features", href: "#features" },
    { label: "Workflow", href: "#workflow" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="container-shell flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white">
            <ShieldCheck size={21} />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-950">
            TeamCredis
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <NavLink
            to="/login"
            className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
          >
            Login
          </NavLink>

          <NavLink to="/register" className="btn-primary py-2">
            Get Started
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
