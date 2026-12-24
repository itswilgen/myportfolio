import { SiteDataProvider } from "./contexts/SiteDataContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ToastProvider } from "./contexts/ToastContext";

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <SiteDataProvider>
        <ToastProvider>{children}</ToastProvider>
      </SiteDataProvider>
    </ThemeProvider>
  );
}
