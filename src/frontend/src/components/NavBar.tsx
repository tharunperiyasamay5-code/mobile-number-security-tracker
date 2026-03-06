import { Button } from "@/components/ui/button";
import { FolderLock, LayoutDashboard, LogOut, Shield } from "lucide-react";
import type { View } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface NavBarProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

export default function NavBar({ currentView, onNavigate }: NavBarProps) {
  const { clear, identity } = useInternetIdentity();

  const principal = identity?.getPrincipal().toString();
  const shortPrincipal = principal
    ? `${principal.slice(0, 5)}…${principal.slice(-4)}`
    : "";

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          type="button"
          onClick={() => onNavigate({ type: "dashboard" })}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center glow-primary group-hover:bg-primary/25 transition-colors">
            <Shield className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-semibold text-sm tracking-wide text-foreground hidden sm:block">
            SecureTrack
          </span>
        </button>

        {/* Nav Links */}
        <nav className="flex items-center gap-1">
          <button
            type="button"
            data-ocid="nav.dashboard.link"
            onClick={() => onNavigate({ type: "dashboard" })}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-body transition-colors ${
              currentView.type === "dashboard"
                ? "bg-primary/15 text-primary border border-primary/25"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Dashboard</span>
          </button>

          <button
            type="button"
            data-ocid="nav.safe_folder.link"
            onClick={() => onNavigate({ type: "safe-folder" })}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-body transition-colors ${
              currentView.type === "safe-folder"
                ? "bg-primary/15 text-primary border border-primary/25"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <FolderLock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Safe Folder</span>
          </button>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {shortPrincipal && (
            <span className="text-xs text-muted-foreground font-mono hidden md:block px-2 py-1 rounded bg-muted/40 border border-border/50">
              {shortPrincipal}
            </span>
          )}
          <Button
            data-ocid="nav.logout.button"
            variant="ghost"
            size="sm"
            onClick={clear}
            className="text-muted-foreground hover:text-foreground hover:bg-muted/50 gap-1.5 font-body text-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
