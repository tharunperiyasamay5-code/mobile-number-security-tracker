import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
import {
  CATEGORY_LABELS,
  Category,
  RISK_LABELS,
  RiskLevel,
  useAddRegistrationEntry,
} from "../hooks/useQueries";

interface AddEntryModalProps {
  open: boolean;
  onClose: () => void;
  phoneTag: string;
}

export default function AddEntryModal({
  open,
  onClose,
  phoneTag,
}: AddEntryModalProps) {
  const [serviceName, setServiceName] = useState("");
  const [category, setCategory] = useState<Category>(Category.other);
  const [notes, setNotes] = useState("");
  const [riskLevel, setRiskLevel] = useState<RiskLevel>(RiskLevel.safe);
  const addEntry = useAddRegistrationEntry();

  const resetForm = () => {
    setServiceName("");
    setCategory(Category.other);
    setNotes("");
    setRiskLevel(RiskLevel.safe);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceName.trim()) return;
    await addEntry.mutateAsync({
      phoneTag,
      entry: {
        serviceName: serviceName.trim(),
        category,
        notes: notes.trim(),
        riskLevel,
        date: BigInt(Date.now() * 1_000_000),
      },
    });
    resetForm();
    onClose();
  };

  const handleClose = () => {
    if (addEntry.isPending) return;
    resetForm();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="bg-card border-border/80 text-foreground max-w-md shadow-card">
        <DialogHeader>
          <DialogTitle className="font-display text-lg flex items-center gap-2">
            <Plus className="w-4 h-4 text-primary" />
            Add Registration Entry
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-body text-sm">
            Log a service or app that uses this phone number.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label
              htmlFor="service-name"
              className="text-foreground font-body text-sm font-medium"
            >
              Service / App Name
            </Label>
            <Input
              id="service-name"
              data-ocid="add_entry.service.input"
              placeholder="e.g. WhatsApp, Google, PayPal…"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="bg-input border-border/60 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-body"
              required
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-foreground font-body text-sm font-medium">
                Category
              </Label>
              <Select
                value={category}
                onValueChange={(v) => setCategory(v as Category)}
              >
                <SelectTrigger
                  data-ocid="add_entry.category.select"
                  className="bg-input border-border/60 text-foreground focus:ring-primary font-body"
                >
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border/60 font-body">
                  {Object.values(Category).map((cat) => (
                    <SelectItem
                      key={cat}
                      value={cat}
                      className="text-foreground hover:bg-accent focus:bg-accent"
                    >
                      {CATEGORY_LABELS[cat]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-foreground font-body text-sm font-medium">
                Risk Level
              </Label>
              <Select
                value={riskLevel}
                onValueChange={(v) => setRiskLevel(v as RiskLevel)}
              >
                <SelectTrigger
                  data-ocid="add_entry.risk.select"
                  className="bg-input border-border/60 text-foreground focus:ring-primary font-body"
                >
                  <SelectValue placeholder="Select risk" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border/60 font-body">
                  <SelectItem
                    value={RiskLevel.safe}
                    className="text-safe hover:bg-accent focus:bg-accent"
                  >
                    {RISK_LABELS[RiskLevel.safe]}
                  </SelectItem>
                  <SelectItem
                    value={RiskLevel.suspicious}
                    className="text-suspicious hover:bg-accent focus:bg-accent"
                  >
                    {RISK_LABELS[RiskLevel.suspicious]}
                  </SelectItem>
                  <SelectItem
                    value={RiskLevel.malware}
                    className="text-malware hover:bg-accent focus:bg-accent"
                  >
                    {RISK_LABELS[RiskLevel.malware]}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="entry-notes"
              className="text-foreground font-body text-sm font-medium"
            >
              Notes{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              id="entry-notes"
              data-ocid="add_entry.notes.textarea"
              placeholder="Additional details about this registration…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="bg-input border-border/60 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-body resize-none"
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              type="button"
              data-ocid="add_entry.cancel_button"
              variant="outline"
              onClick={handleClose}
              disabled={addEntry.isPending}
              className="flex-1 border-border/60 text-muted-foreground hover:text-foreground font-body"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="add_entry.submit_button"
              disabled={addEntry.isPending || !serviceName.trim()}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-body"
            >
              {addEntry.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding…
                </>
              ) : (
                "Add Entry"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
