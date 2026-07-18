import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { api, apiBaseUrl } from "../api/http.js";
import { useAuthStore } from "../store/authStore.js";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6)
});

const demoUsers = [
  { label: "Admin", email: "admin@impactifly.test", password: "admin123" },
  { label: "Manager", email: "manager@impactifly.test", password: "manager123" }
];

export default function LoginPage() {
  const navigate = useNavigate();
  const setSession = useAuthStore((state) => state.setSession);
  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@impactifly.test",
      password: "admin123"
    }
  });

  const loginMutation = useMutation({
    mutationFn: api.login,
    onSuccess: (session) => {
      setSession(session);
      navigate("/");
    }
  });

  function selectDemoUser(demoUser) {
    loginForm.reset({ email: demoUser.email, password: demoUser.password });
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-6">
      <section className="w-full max-w-md rounded-card bg-white p-6 shadow-xl">
        <p className="text-xs font-bold uppercase text-muted">Impactifly Giving Ops</p>
        <h1 className="mt-2 text-3xl font-black">Sign in</h1>
        <p className="mt-2 text-sm text-muted">Choose a demo account or enter credentials manually.</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {demoUsers.map((demoUser) => (
            <button key={demoUser.email} className="secondary-button" type="button" onClick={() => selectDemoUser(demoUser)}>
              {demoUser.label}
            </button>
          ))}
        </div>

        <form className="mt-6 grid gap-4" onSubmit={loginForm.handleSubmit((credentials) => loginMutation.mutate({ ...credentials, email: credentials.email.trim() }))}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input className="input" id="email" type="email" {...loginForm.register("email")} />
            {loginForm.formState.errors.email ? <p className="text-sm text-red-600">{loginForm.formState.errors.email.message}</p> : null}
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input className="input" id="password" type="password" {...loginForm.register("password")} />
            {loginForm.formState.errors.password ? <p className="text-sm text-red-600">{loginForm.formState.errors.password.message}</p> : null}
          </div>
          {loginMutation.isError ? (
            <p className="rounded-card bg-red-50 p-3 text-sm text-red-700">
              Login failed. Confirm the API is running at {apiBaseUrl} and use admin123 or manager123.
            </p>
          ) : null}
          <button className="primary-button" type="submit" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Signing in..." : "Sign in"}
          </button>
          <p className="text-xs text-muted">API: {apiBaseUrl}</p>
        </form>
      </section>
    </main>
  );
}
