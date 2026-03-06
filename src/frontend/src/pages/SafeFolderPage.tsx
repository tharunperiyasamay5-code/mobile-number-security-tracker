import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { FolderLock, Loader2, Lock, Save, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSaveUserProfile, useUserProfile } from "../hooks/useQueries";

export default function SafeFolderPage() {
  const { data: profile, isLoading, isError } = useUserProfile();
  const saveProfile = useSaveUserProfile();

  const [name, setName] = useState("");
  const [primaryPhone, setPrimaryPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  // Populate form when profile loads
  useEffect(() => {
    if (profile) {
      setName(profile.name ?? "");
      setPrimaryPhone(profile.primaryPhoneNumber ?? "");
      setNotes(profile.notes ?? "");
      setIsDirty(false);
    }
  }, [profile]);

  const handleChange =
    (setter: (v: string) => void) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setter(e.target.value);
      setIsDirty(true);
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveProfile.mutateAsync({
      name: name.trim(),
      primaryPhoneNumber: primaryPhone.trim(),
      notes: notes.trim(),
    });
    setIsDirty(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-start gap-4 mb-8"
      >
        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0 glow-primary">
          <FolderLock className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Safe Folder
          </h1>
          <p className="text-muted-foreground text-sm font-body mt-1 leading-relaxed">
            Your personal security vault. Information stored here is encrypted
            and only accessible to you on the Internet Computer blockchain.
          </p>
        </div>
      </motion.div>

      {/* Security badge */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex items-center gap-2.5 bg-safe-subtle border border-safe/25 rounded-lg px-4 py-2.5 mb-6"
      >
        <ShieldCheck className="w-4 h-4 text-safe flex-shrink-0" />
        <p className="text-safe text-xs font-body font-medium">
          End-to-end secure — stored on-chain, visible only to your identity
        </p>
        <Lock className="w-3.5 h-3.5 text-safe/60 ml-auto flex-shrink-0" />
      </motion.div>

      {/* Loading */}
      {isLoading && (
        <div className="bg-card border border-border/60 rounded-xl p-6 space-y-5">
          <div className="space-y-2">
            <Skeleton className="h-3 w-24 bg-muted/50" />
            <Skeleton className="h-10 w-full bg-muted/40" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-32 bg-muted/50" />
            <Skeleton className="h-10 w-full bg-muted/40" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-20 bg-muted/50" />
            <Skeleton className="h-24 w-full bg-muted/40" />
          </div>
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="bg-malware-subtle border border-malware/30 rounded-xl p-8 text-center">
          <p className="text-foreground font-display font-semibold">
            Failed to load Safe Folder
          </p>
          <p className="text-muted-foreground font-body text-sm mt-1">
            Please try refreshing the page.
          </p>
        </div>
      )}

      {/* Form */}
      {!isLoading && !isError && (
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          onSubmit={handleSubmit}
          className="bg-card border border-border/60 rounded-xl p-6 shadow-card space-y-5"
        >
          <div className="space-y-1.5">
            <Label
              htmlFor="sf-name"
              className="text-foreground font-body text-sm font-medium"
            >
              Your Name
            </Label>
            <Input
              id="sf-name"
              data-ocid="safe_folder.name.input"
              placeholder="Enter your full name"
              value={name}
              onChange={handleChange(setName)}
              className="bg-input border-border/60 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-body"
            />
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="sf-phone"
              className="text-foreground font-body text-sm font-medium"
            >
              Primary Phone Number
            </Label>
            <Input
              id="sf-phone"
              data-ocid="safe_folder.phone.input"
              placeholder="+1 555 123 4567"
              type="tel"
              value={primaryPhone}
              onChange={handleChange(setPrimaryPhone)}
              className="bg-input border-border/60 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-body font-mono"
            />
            <p className="text-xs text-muted-foreground font-body">
              Your most important number to protect
            </p>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="sf-notes"
              className="text-foreground font-body text-sm font-medium"
            >
              Private Notes
            </Label>
            <Textarea
              id="sf-notes"
              data-ocid="safe_folder.notes.textarea"
              placeholder="Store any private security notes here — account recovery info, PIN reminders, or anything else you want to keep safe…"
              value={notes}
              onChange={handleChange(setNotes)}
              rows={5}
              className="bg-input border-border/60 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-body resize-none"
            />
            <p className="text-xs text-muted-foreground font-body">
              Only you can see this — stored encrypted on-chain
            </p>
          </div>

          {saveProfile.isError && (
            <p
              data-ocid="safe_folder.error_state"
              className="text-malware text-sm font-body bg-malware-subtle border border-malware/25 rounded-md px-3 py-2"
            >
              Failed to save. Please try again.
            </p>
          )}

          {saveProfile.isSuccess && !isDirty && (
            <p
              data-ocid="safe_folder.success_state"
              className="text-safe text-sm font-body bg-safe-subtle border border-safe/25 rounded-md px-3 py-2 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Saved securely to the blockchain
            </p>
          )}

          <div className="pt-1">
            <Button
              type="submit"
              data-ocid="safe_folder.save_button"
              disabled={saveProfile.isPending || !isDirty}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold h-11 gap-2 glow-primary disabled:opacity-50 disabled:glow-none"
            >
              {saveProfile.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving securely…
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  {isDirty ? "Save to Safe Folder" : "Saved"}
                </>
              )}
            </Button>
          </div>
        </motion.form>
      )}

      {/* No profile yet */}
      {!isLoading && !isError && !profile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-center"
        >
          <p className="text-xs text-muted-foreground font-body">
            No profile saved yet. Fill in the fields above and click Save.
          </p>
        </motion.div>
      )}
    </div>
  );
}
