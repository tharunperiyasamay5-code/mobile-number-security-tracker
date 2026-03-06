import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertTriangle,
  ChevronRight,
  Phone,
  Plus,
  Shield,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import AddPhoneModal from "../components/AddPhoneModal";
import DeletePhoneDialog from "../components/DeletePhoneDialog";
import {
  type PhoneNumber,
  countHighRiskEntries,
  hasHighRiskEntries,
  usePhoneNumbers,
} from "../hooks/useQueries";

interface DashboardPageProps {
  onViewEntries: (tag: string, number: string) => void;
}

function PhoneCard({
  phone,
  index,
  onView,
  onDelete,
}: {
  phone: PhoneNumber;
  index: number;
  onView: () => void;
  onDelete: () => void;
}) {
  const counts = countHighRiskEntries(phone);
  const isHighRisk = counts.suspicious > 0 || counts.malware > 0;

  return (
    <motion.div
      data-ocid={`dashboard.phone.item.${index}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className={`group relative bg-card border rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all ${
        isHighRisk
          ? "border-suspicious/30 hover:border-suspicious/50"
          : "border-border/60 hover:border-primary/30"
      }`}
    >
      {/* Subtle glow for high-risk */}
      {isHighRisk && (
        <div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{ boxShadow: "inset 0 0 0 1px oklch(0.76 0.19 65 / 0.15)" }}
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${
              isHighRisk
                ? "bg-suspicious-subtle border border-suspicious/25"
                : "bg-primary/10 border border-primary/20"
            }`}
          >
            <Phone
              className={`w-5 h-5 ${isHighRisk ? "text-suspicious" : "text-primary"}`}
            />
          </div>

          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground text-base leading-tight truncate">
              {phone.tag}
            </h3>
            <p className="text-muted-foreground font-mono text-sm mt-0.5">
              {phone.number}
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-xs text-muted-foreground font-body bg-muted/40 border border-border/40 px-2 py-0.5 rounded-full">
                {phone.entries.length}{" "}
                {phone.entries.length === 1 ? "entry" : "entries"}
              </span>
              {counts.suspicious > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-body font-medium text-suspicious bg-suspicious-subtle border border-suspicious/25 px-2 py-0.5 rounded-full">
                  <AlertTriangle className="w-3 h-3" />
                  {counts.suspicious} suspicious
                </span>
              )}
              {counts.malware > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-body font-medium text-malware bg-malware-subtle border border-malware/25 px-2 py-0.5 rounded-full">
                  <ShieldAlert className="w-3 h-3" />
                  {counts.malware} malware
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="w-8 h-8 text-muted-foreground hover:text-malware hover:bg-malware-subtle opacity-0 group-hover:opacity-100 transition-all"
            aria-label="Delete phone number"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="sm"
            onClick={onView}
            className="bg-primary/10 text-primary border border-primary/25 hover:bg-primary/20 font-body text-xs gap-1 h-8"
          >
            View
            <ChevronRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function DashboardPage({ onViewEntries }: DashboardPageProps) {
  const { data: phones, isLoading, isError } = usePhoneNumbers();
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PhoneNumber | null>(null);

  const hasAnyHighRisk = phones?.some(hasHighRiskEntries) ?? false;
  const totalMalware =
    phones?.reduce((acc, p) => acc + countHighRiskEntries(p).malware, 0) ?? 0;
  const totalSuspicious =
    phones?.reduce((acc, p) => acc + countHighRiskEntries(p).suspicious, 0) ??
    0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Dashboard
          </h1>
          <p className="text-muted-foreground text-sm font-body mt-1">
            Monitor your mobile numbers and their security status
          </p>
        </div>
        <Button
          data-ocid="dashboard.add_phone.button"
          onClick={() => setAddModalOpen(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-body gap-2 glow-primary"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Number</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      {/* Security Alert Banner */}
      <AnimatePresence>
        {hasAnyHighRisk && !isLoading && (
          <motion.div
            data-ocid="dashboard.alert.panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mb-6 bg-suspicious-subtle border border-suspicious/30 rounded-xl p-4 flex items-start gap-3"
          >
            <div className="w-9 h-9 rounded-lg bg-suspicious/15 border border-suspicious/25 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-suspicious animate-pulse-glow" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-semibold text-suspicious text-sm">
                Security Alert Detected
              </p>
              <p className="text-muted-foreground font-body text-sm mt-0.5 leading-relaxed">
                {totalMalware > 0 && (
                  <span className="text-malware font-medium">
                    {totalMalware} malware{" "}
                    {totalMalware === 1 ? "threat" : "threats"}
                  </span>
                )}
                {totalMalware > 0 && totalSuspicious > 0 && " and "}
                {totalSuspicious > 0 && (
                  <span className="text-suspicious font-medium">
                    {totalSuspicious} suspicious{" "}
                    {totalSuspicious === 1 ? "entry" : "entries"}
                  </span>
                )}{" "}
                found across your registered numbers. Review them immediately.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats row */}
      {!isLoading && phones && phones.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card border border-border/60 rounded-lg p-3 text-center">
            <p className="font-display text-xl font-bold text-foreground">
              {phones.length}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Numbers tracked
            </p>
          </div>
          <div className="bg-card border border-suspicious/25 rounded-lg p-3 text-center">
            <p className="font-display text-xl font-bold text-suspicious">
              {totalSuspicious}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Suspicious
            </p>
          </div>
          <div className="bg-card border border-malware/25 rounded-lg p-3 text-center">
            <p className="font-display text-xl font-bold text-malware">
              {totalMalware}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Malware
            </p>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div data-ocid="dashboard.loading_state" className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-card border border-border/60 rounded-xl p-5"
            >
              <div className="flex items-start gap-3">
                <Skeleton className="w-10 h-10 rounded-lg flex-shrink-0 bg-muted/50" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32 bg-muted/50" />
                  <Skeleton className="h-3 w-48 bg-muted/40" />
                  <Skeleton className="h-5 w-24 mt-2 bg-muted/40" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div
          data-ocid="dashboard.error_state"
          className="bg-malware-subtle border border-malware/30 rounded-xl p-8 text-center"
        >
          <ShieldAlert className="w-10 h-10 text-malware mx-auto mb-3" />
          <p className="text-foreground font-display font-semibold">
            Failed to load phone numbers
          </p>
          <p className="text-muted-foreground font-body text-sm mt-1">
            Please try refreshing the page.
          </p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && phones?.length === 0 && (
        <motion.div
          data-ocid="dashboard.empty_state"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border/60 rounded-xl p-12 text-center"
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-7 h-7 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground text-lg mb-2">
            No phone numbers yet
          </h3>
          <p className="text-muted-foreground font-body text-sm max-w-xs mx-auto leading-relaxed">
            Add your first mobile number to start tracking its security status
            and registrations.
          </p>
          <Button
            onClick={() => setAddModalOpen(true)}
            className="mt-5 bg-primary text-primary-foreground hover:bg-primary/90 font-body gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Your First Number
          </Button>
        </motion.div>
      )}

      {/* Phone Cards */}
      {!isLoading && !isError && phones && phones.length > 0 && (
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {phones.map((phone, i) => (
              <PhoneCard
                key={phone.tag}
                phone={phone}
                index={i + 1}
                onView={() => onViewEntries(phone.tag, phone.number)}
                onDelete={() => setDeleteTarget(phone)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modals */}
      <AddPhoneModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />
      {deleteTarget && (
        <DeletePhoneDialog
          open={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          phoneTag={deleteTarget.tag}
          phoneNumber={deleteTarget.number}
        />
      )}
    </div>
  );
}
