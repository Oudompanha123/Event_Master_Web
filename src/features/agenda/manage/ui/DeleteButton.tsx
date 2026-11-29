"use client";

import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import deleteAgenda from "@/entities/agenda/api/deleteAgendaAction";
import { Button } from "@/shared/ui/kit/button";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";

/** Deletes the event's whole agenda (after confirmation). */
export function DeleteButton({ id, onDeleteSuccess }: { id: string | number; onDeleteSuccess: () => void }) {
  return (
    <ConfirmDialog
      trigger={
        <Button variant="destructive" className="h-11 rounded-full px-5">
          <Trash2 aria-hidden="true" /> Delete agenda
        </Button>
      }
      image="/images/delete.svg"
      title="Delete this agenda?"
      description="All of its sessions are removed."
      onConfirm={async () => {
        try {
          await deleteAgenda(id);
          toast.success("Agenda deleted.");
          onDeleteSuccess();
        } catch {
          toast.error("Can't delete the agenda. Please try again.");
          return false;
        }
      }}
    />
  );
}

export default DeleteButton;
