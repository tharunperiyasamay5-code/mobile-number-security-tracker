import { cn } from "@/lib/utils";
import { AlertTriangle, Bug, Shield } from "lucide-react";
import { RISK_LABELS, RiskLevel } from "../hooks/useQueries";

interface RiskBadgeProps {
  riskLevel: RiskLevel;
  size?: "sm" | "md";
  showIcon?: boolean;
}

const RISK_CONFIG = {
  [RiskLevel.safe]: {
    className: "bg-safe-subtle text-safe border-safe",
    icon: Shield,
  },
  [RiskLevel.suspicious]: {
    className: "bg-suspicious-subtle text-suspicious border-suspicious",
    icon: AlertTriangle,
  },
  [RiskLevel.malware]: {
    className: "bg-malware-subtle text-malware border-malware",
    icon: Bug,
  },
};

export default function RiskBadge({
  riskLevel,
  size = "sm",
  showIcon = true,
}: RiskBadgeProps) {
  const config = RISK_CONFIG[riskLevel] ?? RISK_CONFIG[RiskLevel.safe];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-body font-medium",
        config.className,
        size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1",
      )}
    >
      {showIcon && (
        <Icon className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} />
      )}
      {RISK_LABELS[riskLevel]}
    </span>
  );
}
