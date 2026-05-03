import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="card p-8">
      <div className="mb-8">
        <p className="text-sm font-semibold text-brand-600">Welcome back</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          Login to TeamCredis
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Continue managing your team projects and contribution records.
        </p>
      </div>

      <form className="space-y-5">
        <div>
          <label className="label" htmlFor="email">
            Email address
          </label>
          <input
            className="input-field"
            id="email"
            type="email"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <input
            className="input-field"
            id="password"
            type="password"
            placeholder="••••••••"
          />
        </div>

        <button className="btn-primary w-full" type="button">
          Login
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Do not have an account?{" "}
        <Link to="/register" className="font-semibold text-brand-600">
          Create account
        </Link>
      </p>
    </div>
  );
};

export default Login;
