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
import { Loader2, Phone } from "lucide-react";
import { useState } from "react";
import { useAddPhoneNumber } from "../hooks/useQueries";

interface AddPhoneModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AddPhoneModal({ open, onClose }: AddPhoneModalProps) {
  const [tag, setTag] = useState("");
  const [number, setNumber] = useState("");
  const addPhone = useAddPhoneNumber();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tag.trim() || !number.trim()) return;
    await addPhone.mutateAsync({ tag: tag.trim(), number: number.trim() });
    setTag("");
    setNumber("");
    onClose();
  };

  const handleClose = () => {
    if (addPhone.isPending) return;
    setTag("");
    setNumber("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="bg-card border-border/80 text-foreground max-w-md shadow-card">
        <DialogHeader>
          <DialogTitle className="font-display text-lg flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            Add Phone Number
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-body text-sm">
            Add a mobile number to start tracking its registrations and security
            status.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label
              htmlFor="phone-tag"
              className="text-foreground font-body text-sm font-medium"
            >
              Label
            </Label>
            <Input
              id="phone-tag"
              data-ocid="add_phone.tag.input"
              placeholder="e.g. Personal, Work, Backup…"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="bg-input border-border/60 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-body"
              required
              autoFocus
            />
            <p className="text-xs text-muted-foreground font-body">
              A unique label to identify this number
            </p>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="phone-number"
              className="text-foreground font-body text-sm font-medium"
            >
              Phone Number
            </Label>
            <Input
              id="phone-number"
              data-ocid="add_phone.number.input"
              placeholder="+1 555 123 4567"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="bg-input border-border/60 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary font-body"
              type="tel"
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              data-ocid="add_phone.cancel_button"
              variant="outline"
              onClick={handleClose}
              disabled={addPhone.isPending}
              className="flex-1 border-border/60 text-muted-foreground hover:text-foreground font-body"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="add_phone.submit_button"
              disabled={addPhone.isPending || !tag.trim() || !number.trim()}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-body"
            >
              {addPhone.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding…
                </>
              ) : (
                "Add Number"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
