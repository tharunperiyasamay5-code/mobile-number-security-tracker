import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clock, FileText, Plus, ShieldAlert } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import AddEntryModal from "../components/AddEntryModal";
import CategoryBadge from "../components/CategoryBadge";
import RiskBadge from "../components/RiskBadge";
import {
  type RegistrationEntry,
  RiskLevel,
  formatEntryDate,
  useEntriesForPhone,
} from "../hooks/useQueries";

interface EntriesPageProps {
  phoneTag: string;
  phoneNumber: string;
  onBack: () => void;
}

function EntryCard({
  entry,
  index,
}: { entry: RegistrationEntry; index: number }) {
  const isMalware = entry.riskLevel === RiskLevel.malware;
  const isSuspicious = entry.riskLevel === RiskLevel.suspicious;

  return (
    <motion.div
      data-ocid={`phone.entry.item.${index}`}
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`relative bg-card border rounded-xl p-4 shadow-card ${
        isMalware
          ? "border-malware/30"
          : isSuspicious
            ? "border-suspicious/30"
            : "border-border/60"
      }`}
    >
      {/* Left accent line */}
      <div
        className={`absolute left-0 top-3 bottom-3 w-0.5 rounded-full ${
          isMalware ? "bg-malware" : isSuspicious ? "bg-suspicious" : "bg-safe"
        }`}
      />

      <div className="pl-3">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="min-w-0">
            <h4 className="font-display font-semibold text-foreground text-sm leading-tight">
              {entry.serviceName}
            </h4>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground font-body">
              <Clock className="w-3 h-3" />
              {formatEntryDate(entry.date)}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            <CategoryBadge category={entry.category} size="sm" />
            <RiskBadge riskLevel={entry.riskLevel} size="sm" />
          </div>
        </div>

        {entry.notes && (
          <p className="text-muted-foreground font-body text-xs mt-2 leading-relaxed bg-muted/20 rounded-md px-2.5 py-1.5 border border-border/30">
            {entry.notes}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function EntriesPage({
  phoneTag,
  phoneNumber,
  onBack,
}: EntriesPageProps) {
  const { data: entries, isLoading, isError } = useEntriesForPhone(phoneTag);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const malwareCount =
    entries?.filter((e) => e.riskLevel === RiskLevel.malware).length ?? 0;
  const suspiciousCount =
    entries?.filter((e) => e.riskLevel === RiskLevel.suspicious).length ?? 0;
  const safeCount =
    entries?.filter((e) => e.riskLevel === RiskLevel.safe).length ?? 0;

  // Sort entries by date descending
  const sortedEntries = entries
    ? [...entries].sort((a, b) => Number(b.date - a.date))
    : [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Button
          data-ocid="phone.back.button"
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground hover:bg-muted/50 w-9 h-9 flex-shrink-0"
          aria-label="Back to dashboard"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="font-display text-xl font-bold text-foreground truncate">
              {phoneTag}
            </h1>
          </div>
          <p className="text-muted-foreground text-sm font-mono">
            {phoneNumber}
          </p>
        </div>
        <Button
          data-ocid="phone.add_entry.button"
          onClick={() => setAddModalOpen(true)}
          className="ml-auto bg-primary text-primary-foreground hover:bg-primary/90 font-body gap-2 flex-shrink-0"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Entry</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      {/* Stats row */}
      {!isLoading && entries && entries.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card border border-safe/25 rounded-lg p-3 text-center">
            <p className="font-display text-xl font-bold text-safe">
              {safeCount}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Safe
            </p>
          </div>
          <div className="bg-card border border-suspicious/25 rounded-lg p-3 text-center">
            <p className="font-display text-xl font-bold text-suspicious">
              {suspiciousCount}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Suspicious
            </p>
          </div>
          <div className="bg-card border border-malware/25 rounded-lg p-3 text-center">
            <p className="font-display text-xl font-bold text-malware">
              {malwareCount}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Malware
            </p>
          </div>
        </div>
      )}

      {/* Malware alert */}
      <AnimatePresence>
        {!isLoading && malwareCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mb-6 bg-malware-subtle border border-malware/30 rounded-xl p-4 flex items-center gap-3"
          >
            <ShieldAlert className="w-5 h-5 text-malware flex-shrink-0" />
            <p className="font-body text-sm text-malware">
              <span className="font-semibold">
                {malwareCount} malware{" "}
                {malwareCount === 1 ? "threat" : "threats"}
              </span>{" "}
              detected for this number. Immediately review and secure all linked
              accounts.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading State */}
      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-card border border-border/60 rounded-xl p-4"
            >
              <div className="pl-3 space-y-2">
                <Skeleton className="h-4 w-40 bg-muted/50" />
                <Skeleton className="h-3 w-28 bg-muted/40" />
                <div className="flex gap-2 mt-1">
                  <Skeleton className="h-5 w-20 rounded-md bg-muted/40" />
                  <Skeleton className="h-5 w-16 rounded-full bg-muted/40" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className="bg-malware-subtle border border-malware/30 rounded-xl p-8 text-center">
          <ShieldAlert className="w-10 h-10 text-malware mx-auto mb-3" />
          <p className="text-foreground font-display font-semibold">
            Failed to load entries
          </p>
          <p className="text-muted-foreground font-body text-sm mt-1">
            Please try again.
          </p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && sortedEntries.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border/60 rounded-xl p-12 text-center"
        >
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
            <FileText className="w-7 h-7 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground text-lg mb-2">
            No entries yet
          </h3>
          <p className="text-muted-foreground font-body text-sm max-w-xs mx-auto leading-relaxed">
            Start logging which services and apps are registered with this phone
            number.
          </p>
          <Button
            onClick={() => setAddModalOpen(true)}
            className="mt-5 bg-primary text-primary-foreground hover:bg-primary/90 font-body gap-2"
          >
            <Plus className="w-4 h-4" />
            Add First Entry
          </Button>
        </motion.div>
      )}

      {/* Entry List */}
      {!isLoading && !isError && sortedEntries.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs text-muted-foreground font-body mb-3">
            {sortedEntries.length}{" "}
            {sortedEntries.length === 1 ? "entry" : "entries"} — newest first
          </p>
          <AnimatePresence mode="popLayout">
            {sortedEntries.map((entry, i) => (
              <EntryCard
                key={`${entry.serviceName}-${entry.date}`}
                entry={entry}
                index={i + 1}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <AddEntryModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        phoneTag={phoneTag}
      />
    </div>
  );
}
