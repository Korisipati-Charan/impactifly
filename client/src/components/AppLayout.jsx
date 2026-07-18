import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore.js";

const navigationItems = [
  { label: "Dashboard", path: "/" },
  { label: "Campaigns", path: "/campaigns" },
  { label: "Donations", path: "/donations" },
  { label: "Donors", path: "/donors" },
  { label: "Reports", path: "/reports" },
  { label: "Admin", path: "/admin" }
];

export default function AppLayout() {
  const navigate = useNavigate();
  const { name, role, signOut } = useAuthStore();

  function signOutAndReturnToLogin() {
    signOut();
    navigate("/login");
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="bg-slate-950 p-5 text-white">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-card bg-teal-200 font-black text-teal-950">I</div>
          <div>
            <p className="font-bold">Impactifly</p>
            <p className="text-xs text-slate-400">Giving Ops</p>
          </div>
        </div>
        <nav className="grid gap-2">
          {navigationItems.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `rounded-card px-3 py-2 text-sm font-semibold ${isActive ? "bg-teal-200 text-teal-950" : "text-slate-300 hover:bg-white/10"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div>
        <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-100/90 px-6 py-4 backdrop-blur">
          <div>
            <p className="text-xs font-bold uppercase text-muted">Online donation and charity management</p>
            <h1 className="text-2xl font-black">Giving Operations</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right text-sm">
              <p className="font-bold">{name}</p>
              <p className="text-muted">{role}</p>
            </div>
            <button className="secondary-button" type="button" onClick={signOutAndReturnToLogin}>Logout</button>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
