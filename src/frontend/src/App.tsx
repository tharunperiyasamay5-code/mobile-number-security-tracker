import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import NavBar from "./components/NavBar";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import DashboardPage from "./pages/DashboardPage";
import EntriesPage from "./pages/EntriesPage";
import LoginPage from "./pages/LoginPage";
import SafeFolderPage from "./pages/SafeFolderPage";

export type View =
  | { type: "dashboard" }
  | { type: "entries"; phoneTag: string; phoneNumber: string }
  | { type: "safe-folder" };

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const [view, setView] = useState<View>({ type: "dashboard" });

  const isLoggedIn = !!identity;

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-muted-foreground text-sm font-body">
            Initializing secure session…
          </p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <>
        <LoginPage />
        <Toaster theme="dark" position="top-right" />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavBar currentView={view} onNavigate={setView} />
      <main className="flex-1">
        {view.type === "dashboard" && (
          <DashboardPage
            onViewEntries={(tag, number) =>
              setView({ type: "entries", phoneTag: tag, phoneNumber: number })
            }
          />
        )}
        {view.type === "entries" && (
          <EntriesPage
            phoneTag={view.phoneTag}
            phoneNumber={view.phoneNumber}
            onBack={() => setView({ type: "dashboard" })}
          />
        )}
        {view.type === "safe-folder" && <SafeFolderPage />}
      </main>
      <footer className="border-t border-border/50 py-4 px-6 text-center">
        <p className="text-muted-foreground text-xs font-body">
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
      <Toaster theme="dark" position="top-right" />
    </div>
  );
}
