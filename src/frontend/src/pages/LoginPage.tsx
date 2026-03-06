import { Button } from "@/components/ui/button";
import { AlertTriangle, FolderLock, Lock, Search, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const features = [
  {
    icon: Search,
    title: "Track Registrations",
    description: "Log every service and app using your mobile number",
  },
  {
    icon: AlertTriangle,
    title: "Security Alerts",
    description: "Instant warnings for suspicious or malware-linked entries",
  },
  {
    icon: FolderLock,
    title: "Safe Folder",
    description: "Encrypted personal vault stored on the blockchain",
  },
  {
    icon: Lock,
    title: "Private & Secure",
    description: "Only you can access your data — no third parties",
  },
];

export default function LoginPage() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Background decorative elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.72 0.16 196 / 0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.72 0.16 196 / 0.05) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-6"
        >
          <div className="w-20 h-20 rounded-2xl bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto glow-primary">
            <Shield className="w-10 h-10 text-primary" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="font-display text-4xl font-bold text-foreground tracking-tight mb-2">
            SecureTrack
          </h1>
          <p className="text-muted-foreground font-body text-base leading-relaxed max-w-sm mx-auto">
            Your personal mobile number security guardian. Track registrations,
            detect threats, and keep your data safe.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-8 w-full"
        >
          <Button
            data-ocid="login.primary_button"
            onClick={login}
            disabled={isLoggingIn}
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold text-base h-12 glow-primary transition-all"
          >
            {isLoggingIn ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                Connecting…
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Login with Internet Identity
              </span>
            )}
          </Button>
          <p className="text-xs text-muted-foreground mt-3 font-body">
            Secure, private authentication — no passwords required
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 gap-3 w-full"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
              className="bg-card border border-border/60 rounded-lg p-4 text-left shadow-card"
            >
              <div className="w-8 h-8 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center mb-2">
                <f.icon className="w-4 h-4 text-primary" />
              </div>
              <p className="text-sm font-display font-semibold text-foreground">
                {f.title}
              </p>
              <p className="text-xs text-muted-foreground mt-1 font-body leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 mt-12 text-xs text-muted-foreground font-body"
      >
        &copy; {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </motion.p>
    </div>
  );
}
