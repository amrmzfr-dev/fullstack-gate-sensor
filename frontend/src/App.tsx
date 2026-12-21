import { MovedBanner } from "@/components/MovedBanner";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/useIsMobile";
import { DashboardPage } from "@/pages/DashboardPage";
import { LoginPage } from "@/pages/LoginPage";
import { MobileDashboardPage } from "@/pages/MobileDashboardPage";

// Dark-only app now (see index.html's <html class="dark">) — no light
// variant, no toggle.
export function App() {
  const isMobile = useIsMobile();
  const { isAuthenticated, username, login, logout } = useAuth();

  return (
    // On mobile the page itself can't scroll (html/body are fixed, see
    // index.css), so the banner and the page share one screen-height column
    // and the page fills whatever the banner leaves. has-top-banner tells the
    // mobile page the banner already covers the notch area.
    <div className="has-top-banner flex h-dvh flex-col md:block md:h-auto">
      <MovedBanner />
      <div className="min-h-0 flex-1 overflow-y-auto md:overflow-visible">
        {!isAuthenticated ? (
          <LoginPage onLogin={login} />
        ) : isMobile ? (
          <MobileDashboardPage username={username} onLogout={logout} />
        ) : (
          <DashboardPage username={username} onLogout={logout} />
        )}
      </div>
    </div>
  );
}
