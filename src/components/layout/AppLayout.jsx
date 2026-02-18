/**
 * Main app layout with sidebar, header, and content area.
 */
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function AppLayout({
  pageId,
  userName,
  isDark,
  onThemeToggle,
  isSidebarCollapsed,
  onToggleSidebar,
  isMobileMenuOpen,
  onCloseMobileMenu,
  onOpenMobileMenu,
  onNavigate,
  onSignOut,
  children,
  contentAnimationStyle,
}) {
  return (
    <div
      data-theme={isDark ? "dark" : "light"}
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'DM Sans', sans-serif",
        background: "var(--bg)",
      }}
    >
      {/* Mobile overlay when sidebar is open */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.35)",
            zIndex: 199,
          }}
          onClick={onCloseMobileMenu}
        />
      )}

      <Sidebar
        currentPageId={pageId}
        onNavigate={onNavigate}
        onSignOut={onSignOut}
        isCollapsed={isSidebarCollapsed}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobileMenu={onCloseMobileMenu}
      />

      <main
        className={`mn${isSidebarCollapsed ? " w" : ""}`}
        style={{ flex: 1, minHeight: "100vh" }}
      >
        <Header
          pageId={pageId}
          userName={userName}
          isDark={isDark}
          onThemeToggle={onThemeToggle}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={onToggleSidebar}
          onOpenMobileMenu={onOpenMobileMenu}
        />

        <div
          className="pg"
          style={{
            padding: "28px 32px",
            maxWidth: 900,
            margin: "0 auto",
            ...contentAnimationStyle,
          }}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
