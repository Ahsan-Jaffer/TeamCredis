import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="card p-8">
      <div className="mb-8">
        <p className="text-sm font-semibold text-brand-600">Create account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          Start with TeamCredis
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Create your profile and start building transparent project teamwork.
        </p>
      </div>

      <form className="space-y-5">
        <div>
          <label className="label" htmlFor="name">
            Full name
          </label>
          <input
            className="input-field"
            id="name"
            type="text"
            placeholder="Your full name"
          />
        </div>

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
            placeholder="Minimum 8 characters"
          />
        </div>

        <button className="btn-primary w-full" type="button">
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-600">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
