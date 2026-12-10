
import { useState } from "react";
import {
  LayoutDashboard,
  Store,
  Users,
  CreditCard,
  Settings,
  Bell,
  LogOut,
  Menu,
  ShoppingCart,
  Package,
  TrendingUp
} from "lucide-react";

import AuthGate from "./components/AuthGate";
import ResetPassword from "./pages/ResetPassword";
import { signOut } from "./lib/auth";

type Language = "en" | "bn" | "hi";

const translations = {
  en: {
    dashboard: "Dashboard",
    shops: "Shops",
    users: "Users",
    subscriptions: "Subscriptions",
    products: "Products",
    billing: "Billing",
    settings: "Settings",
    totalShops: "Total Shops",
    activeUsers: "Active Users",
    revenue: "Total Revenue",
    subscriptionsLabel: "Active Subscriptions",
    overview: "Business Overview",
    welcome: "Welcome to MONIXA",
    admin: "Super Administrator",
    logout: "Logout"
  },
  bn: {
    dashboard: "ড্যাশবোর্ড",
    shops: "দোকান",
    users: "ব্যবহারকারী",
    subscriptions: "সাবস্ক্রিপশন",
    products: "পণ্য",
    billing: "বিলিং",
    settings: "সেটিংস",
    totalShops: "মোট দোকান",
    activeUsers: "সক্রিয় ব্যবহারকারী",
    revenue: "মোট আয়",
    subscriptionsLabel: "সক্রিয় সাবস্ক্রিপশন",
    overview: "ব্যবসার সারসংক্ষেপ",
    welcome: "MONIXA-তে স্বাগতম",
    admin: "সুপার অ্যাডমিন",
    logout: "লগআউট"
  },
  hi: {
    dashboard: "डैशबोर्ड",
    shops: "दुकानें",
    users: "उपयोगकर्ता",
    subscriptions: "सदस्यता",
    products: "उत्पाद",
    billing: "बिलिंग",
    settings: "सेटिंग्स",
    totalShops: "कुल दुकानें",
    activeUsers: "सक्रिय उपयोगकर्ता",
    revenue: "कुल आय",
    subscriptionsLabel: "सक्रिय सदस्यता",
    overview: "व्यापार का विवरण",
    welcome: "MONIXA में आपका स्वागत है",
    admin: "सुपर एडमिन",
    logout: "लॉग आउट"
  }
};

function Dashboard() {
  const [language, setLanguage] = useState<Language>("en");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const t = translations[language];

  const menu = [
    { label: t.dashboard, icon: LayoutDashboard },
    { label: t.shops, icon: Store },
    { label: t.users, icon: Users },
    { label: t.subscriptions, icon: CreditCard },
    { label: t.products, icon: Package },
    { label: t.billing, icon: ShoppingCart },
    { label: t.settings, icon: Settings }
  ];

  const stats = [
    { label: t.totalShops, value: "0", icon: Store },
    { label: t.activeUsers, value: "0", icon: Users },
    { label: t.revenue, value: "₹0", icon: TrendingUp },
    { label: t.subscriptionsLabel, value: "0", icon: CreditCard }
  ];

  async function handleLogout() {
    setLoggingOut(true);
    setLogoutError("");

    try {
      await signOut();
    } catch (error) {
      setLogoutError(
        error instanceof Error
          ? error.message
          : "Logout failed. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
        <div className="brand">
          <div className="brand-mark">M</div>
          <div>
            <h2>MONIXA</h2>
            <span>TECHNOLOGIES</span>
          </div>
        </div>

        <div className="admin-label">{t.admin}</div>

        <nav>
          {menu.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                className={`nav-item ${index === 0 ? "active" : ""}`}
                key={item.label}
                type="button"
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span>MONIXA POS</span>
          <small>Version 0.1.0</small>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="icon-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
            type="button"
          >
            <Menu size={21} />
          </button>

          <div className="topbar-actions">
            <select
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value as Language)
              }
              aria-label="Select language"
            >
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
              <option value="hi">हिन्दी</option>
            </select>

            <button
              className="icon-button"
              aria-label="Notifications"
              type="button"
            >
              <Bell size={20} />
            </button>

            <div className="profile-avatar">M</div>

            <button
              className="icon-button"
              onClick={handleLogout}
              disabled={loggingOut}
              aria-label={t.logout}
              title={t.logout}
              type="button"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>

        {logoutError && (
          <p className="auth-message" role="alert">
            {logoutError}
          </p>
        )}

        <section className="dashboard-content">
          <div className="welcome-section">
            <div>
              <p className="eyebrow">MONIXA CONTROL CENTER</p>
              <h1>{t.welcome}</h1>
              <p className="muted">
                Manage your retail business platform from one place.
              </p>
            </div>

            <div className="admin-chip">
              <span className="status-dot" />
              {t.admin}
            </div>
          </div>

          <h2 className="section-heading">{t.overview}</h2>

          <div className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.label}>
                  <div className="stat-top">
                    <span>{stat.label}</span>
                    <div className="stat-icon">
                      <Icon size={20} />
                    </div>
                  </div>

                  <strong>{stat.value}</strong>
                  <small>Awaiting live database connection</small>
                </div>
              );
            })}
          </div>

          <div className="overview-panel">
            <div>
              <h2>MONIXA</h2>
              <p>Smart Retail. Simplified Business.</p>
              <span>
                Your Super Admin workspace is ready for the next development
                phase.
              </span>
            </div>

            <div className="overview-symbol">M</div>
          </div>

          <footer className="page-footer">
            © 2026 MONIXA Technologies. All rights reserved.
          </footer>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "");

  if (currentPath === "/reset-password") {
    return <ResetPassword />;
  }

  return (
    <AuthGate>
      <Dashboard />
    </AuthGate>
  );
}
