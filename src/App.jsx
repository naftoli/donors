import { useState, useEffect } from "react";
import "./styles/portal.css";
import { PAGE_IDS, AUTH_PAGES } from "./constants/pageIds";
import { AuthLayout } from "./components/layout/AuthLayout";
import { AppLayout } from "./components/layout/AppLayout";
import { mockUser } from "./data/mockData";
import {
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
  ResetSentPage,
  DashboardPage,
  ProfilePage,
  PaymentMethodsPage,
  AddPaymentMethodPage,
  TransactionsPage,
  OutstandingBalancePage,
  MakePaymentPage,
  PaymentResultPage,
  PledgesPage,
  NewPledgePage,
} from "./pages";

/**
 * Main app component. Manages:
 * - Current page (navigation state)
 * - Theme (light/dark)
 * - Sidebar collapse state
 * - Mobile menu state
 * - Page transition animation
 */
export default function App() {
  const [currentPageId, setCurrentPageId] = useState(PAGE_IDS.LOGIN);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isPageFadedIn, setIsPageFadedIn] = useState(false);

  /**
   * Navigate to a page. Triggers fade-out, then updates page and fades in.
   */
  const navigateToPage = (pageId) => {
    setIsPageFadedIn(false);
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      setCurrentPageId(pageId);
      setIsPageFadedIn(true);
    }, 120);
  };

  const handleLogin = () => navigateToPage(PAGE_IDS.DASHBOARD);
  const handleLogout = () => navigateToPage(PAGE_IDS.LOGIN);

  useEffect(() => {
    setIsPageFadedIn(true);
  }, []);

  const contentAnimationStyle = {
    opacity: isPageFadedIn ? 1 : 0,
    transform: isPageFadedIn ? "translateY(0)" : "translateY(10px)",
    transition: "all .35s ease",
  };

  // Auth pages: login, register, forgot password, reset sent
  if (AUTH_PAGES.includes(currentPageId)) {
    return (
      <AuthLayout
        isDark={isDarkMode}
        onThemeToggle={setIsDarkMode}
      >
        <div style={contentAnimationStyle}>
          {currentPageId === PAGE_IDS.LOGIN && (
            <LoginPage onNavigate={navigateToPage} onLogin={handleLogin} />
          )}
          {currentPageId === PAGE_IDS.REGISTER && (
            <RegisterPage
              onNavigate={navigateToPage}
              onRegister={handleLogin}
            />
          )}
          {currentPageId === PAGE_IDS.FORGOT_PASSWORD && (
            <ForgotPasswordPage onNavigate={navigateToPage} />
          )}
          {currentPageId === PAGE_IDS.RESET_SENT && (
            <ResetSentPage onNavigate={navigateToPage} />
          )}
        </div>
      </AuthLayout>
    );
  }

  // Main app layout with sidebar
  const renderPageContent = () => {
    switch (currentPageId) {
      case PAGE_IDS.DASHBOARD:
        return <DashboardPage onNavigate={navigateToPage} />;
      case PAGE_IDS.PROFILE:
        return <ProfilePage />;
      case PAGE_IDS.PAYMENT_METHODS:
        return <PaymentMethodsPage onNavigate={navigateToPage} />;
      case PAGE_IDS.ADD_PAYMENT_METHOD:
        return <AddPaymentMethodPage onNavigate={navigateToPage} />;
      case PAGE_IDS.TRANSACTIONS:
        return <TransactionsPage />;
      case PAGE_IDS.OUTSTANDING_BALANCE:
        return <OutstandingBalancePage onNavigate={navigateToPage} />;
      case PAGE_IDS.MAKE_PAYMENT:
        return <MakePaymentPage onNavigate={navigateToPage} />;
      case PAGE_IDS.PAYMENT_RESULT:
        return <PaymentResultPage onNavigate={navigateToPage} />;
      case PAGE_IDS.PLEDGES:
        return <PledgesPage onNavigate={navigateToPage} />;
      case PAGE_IDS.NEW_PLEDGE:
        return <NewPledgePage onNavigate={navigateToPage} />;
      default:
        return <DashboardPage onNavigate={navigateToPage} />;
    }
  };

  return (
    <AppLayout
      pageId={currentPageId}
      userName={mockUser.name}
      isDark={isDarkMode}
      onThemeToggle={setIsDarkMode}
      isSidebarCollapsed={isSidebarCollapsed}
      onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      isMobileMenuOpen={isMobileMenuOpen}
      onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
      onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      onNavigate={navigateToPage}
      onSignOut={handleLogout}
      contentAnimationStyle={contentAnimationStyle}
    >
      {renderPageContent()}
    </AppLayout>
  );
}
