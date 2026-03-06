import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Loader2, Trash2 } from "lucide-react";
import { useDeletePhoneNumber } from "../hooks/useQueries";

interface DeletePhoneDialogProps {
  open: boolean;
  onClose: () => void;
  phoneTag: string;
  phoneNumber: string;
}

export default function DeletePhoneDialog({
  open,
  onClose,
  phoneTag,
  phoneNumber,
}: DeletePhoneDialogProps) {
  const deletePhone = useDeletePhoneNumber();

  const handleConfirm = async () => {
    await deletePhone.mutateAsync(phoneTag);
    onClose();
  };

  return (
    <AlertDialog
      open={open}
      onOpenChange={(o) => !o && !deletePhone.isPending && onClose()}
    >
      <AlertDialogContent className="bg-card border-border/80 text-foreground shadow-card">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display text-lg flex items-center gap-2">
            <Trash2 className="w-4 h-4 text-malware" />
            Remove Phone Number
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground font-body text-sm">
            Are you sure you want to remove{" "}
            <span className="text-foreground font-medium">{phoneNumber}</span> (
            {phoneTag})? All associated entries will be permanently deleted.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            data-ocid="delete_phone.cancel_button"
            disabled={deletePhone.isPending}
            className="border-border/60 text-muted-foreground hover:text-foreground font-body bg-transparent"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            data-ocid="delete_phone.confirm_button"
            onClick={handleConfirm}
            disabled={deletePhone.isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 font-body"
          >
            {deletePhone.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Removing…
              </>
            ) : (
              "Remove"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
