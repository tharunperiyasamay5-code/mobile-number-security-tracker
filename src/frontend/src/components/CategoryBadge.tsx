import { cn } from "@/lib/utils";
import {
  CreditCard,
  HelpCircle,
  Mail,
  MoreHorizontal,
  ShoppingCart,
  Users,
} from "lucide-react";
import { CATEGORY_LABELS, Category } from "../hooks/useQueries";

interface CategoryBadgeProps {
  category: Category;
  size?: "sm" | "md";
}

const CATEGORY_CONFIG: Record<
  Category,
  { className: string; icon: React.ElementType }
> = {
  [Category.banking]: {
    className: "bg-blue-500/10 text-blue-300 border-blue-500/25",
    icon: CreditCard,
  },
  [Category.email]: {
    className: "bg-violet-500/10 text-violet-300 border-violet-500/25",
    icon: Mail,
  },
  [Category.shopping]: {
    className: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
    icon: ShoppingCart,
  },
  [Category.socialMedia]: {
    className: "bg-pink-500/10 text-pink-300 border-pink-500/25",
    icon: Users,
  },
  [Category.other]: {
    className: "bg-slate-500/10 text-slate-300 border-slate-500/25",
    icon: MoreHorizontal,
  },
  [Category.unknown_]: {
    className: "bg-yellow-500/10 text-yellow-300 border-yellow-500/25",
    icon: HelpCircle,
  },
};

export default function CategoryBadge({
  category,
  size = "sm",
}: CategoryBadgeProps) {
  const config = CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG[Category.other];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border font-body font-medium",
        config.className,
        size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1",
      )}
    >
      <Icon className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} />
      {CATEGORY_LABELS[category]}
    </span>
  );
}
