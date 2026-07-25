import { Link } from "react-router-dom";
import { supabase } from "../lib/Supabaseclient";
import AdminAuthGate from "./Adminauthgate";

type DashboardCard = {
  title: string;
  description: string;
  href: string;
};

const CARDS: DashboardCard[] = [
  {
    title: "Homepage",
    description: "Edit hero slides, product divisions, and featured products shown on the homepage.",
    href: "/adminpages/dashboard/homepage",
  },
  {
    title: "Gloves Listing",
    description: "Edit products shown on the Gloves category page.",
    href: "/adminpages/dashboard/gloves",
  },
  {
    title: "Jackets Listing",
    description: "Edit products shown on the Jackets category page.",
    href: "/adminpages/dashboard/jackets",
  },
  {
    title: "PVC Patches Listing",
    description: "Edit products shown on the PVC Patches category page.",
    href: "/adminpages/dashboard/pvc-patches",
  },
  {
    title: "Sportswear Listing",
    description: "Edit products shown on the Sportswear category page.",
    href: "/adminpages/dashboard/sportswear",
  },
];

function DashboardContent() {
  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="mb-1 text-xs uppercase tracking-[.28em] text-red-400">Velroxgear</p>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          </div>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
            }}
            className="rounded border border-white/15 px-4 py-2 text-sm text-zinc-300 transition hover:border-red-600 hover:text-white"
          >
            Log out
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {CARDS.map((card) => (
            <Link
              key={card.href}
              to={card.href}
              className="block border border-white/10 bg-white/[.03] p-6 transition hover:border-red-600 hover:bg-red-700/[.06]"
            >
              <h2 className="mb-2 text-xl font-bold">{card.title}</h2>
              <p className="text-sm leading-relaxed text-zinc-400">{card.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-red-400">Edit →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <AdminAuthGate>
      <DashboardContent />
    </AdminAuthGate>
  );
}