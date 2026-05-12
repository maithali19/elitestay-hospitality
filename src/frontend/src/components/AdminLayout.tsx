import { Button } from "@/components/ui/button";
import { useIsAdmin } from "@/hooks/useAdmin";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BedDouble,
  Calendar,
  Hotel,
  LayoutDashboard,
  LogOut,
  Menu,
  Star,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Hotels", href: "/admin/hotels", icon: Hotel },
  { label: "Rooms", href: "/admin/rooms", icon: BedDouble },
  { label: "Bookings", href: "/admin/bookings", icon: Calendar },
  { label: "Banquets", href: "/admin/banquets", icon: Star },
  { label: "Corporate", href: "/admin/corporate", icon: Users },
];

function AccessDenied() {
  const { login, isAuthenticated } = useInternetIdentity();
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center p-8 max-w-md">
        <div className="text-6xl mb-4">&#128274;</div>
        <h1 className="font-display text-2xl font-bold text-primary mb-2">
          Admin Access Required
        </h1>
        <p className="text-muted-foreground mb-6">
          {isAuthenticated
            ? "You don't have admin privileges. Please contact support."
            : "Please log in with your admin account to access the admin panel."}
        </p>
        {!isAuthenticated && (
          <Button
            onClick={login}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
            data-ocid="admin.login_button"
          >
            Login with Internet Identity
          </Button>
        )}
        <div className="mt-4">
          <Link
            to="/"
            className="text-sm text-muted-foreground hover:text-accent transition-smooth"
          >
            &larr; Back to main site
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, clear, isInitializing } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  if (isInitializing || adminLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return <AccessDenied />;
  }

  const isActive = (href: string) =>
    href === "/admin" ? currentPath === "/admin" : currentPath.startsWith(href);

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-60 bg-primary text-primary-foreground flex flex-col transform transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0`}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between p-4 border-b border-primary-foreground/10">
          <Link
            to="/admin"
            className="flex flex-col leading-none"
            data-ocid="admin.sidebar.logo_link"
          >
            <span className="font-display text-lg font-bold text-primary-foreground">
              EliteStay
            </span>
            <span className="text-[9px] text-accent tracking-widest uppercase font-semibold">
              Admin Panel
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-primary-foreground/60 hover:text-primary-foreground"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {ADMIN_NAV.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              to={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth ${
                isActive(href)
                  ? "bg-accent text-accent-foreground"
                  : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
              }`}
              onClick={() => setSidebarOpen(false)}
              data-ocid={`admin.nav.${label.toLowerCase()}_link`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-primary-foreground/10">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-smooth"
            data-ocid="admin.logout_button"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setSidebarOpen(false);
          }}
        />
      )}

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-card border-b border-border px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            className="md:hidden p-1.5 text-foreground"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            data-ocid="admin.topbar.menu_button"
          >
            <Menu size={20} />
          </button>
          <h1 className="font-display text-base font-semibold text-primary truncate">
            Admin Panel
          </h1>
          <div className="ml-auto">
            <Link
              to="/"
              className="text-xs text-muted-foreground hover:text-accent transition-smooth"
              data-ocid="admin.topbar.view_site_link"
            >
              View Site &rarr;
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

export default AdminLayout;
