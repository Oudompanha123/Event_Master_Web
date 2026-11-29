"use client";
import { useState } from "react";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import updateAgenda from "@/entities/agenda/api/updateAgendaAction";
import { Button } from "@/shared/ui/kit/button";
import { FormDialog } from "@/shared/ui/form-dialog";
import { AgendaEditor, type AgendaItem } from "./AgendaEditor";

/** "Edit agenda": opens the current sessions for editing. */
export function UpdateAgendaButton({ id, agenda, onUpdateSuccess }: { id: string | number; agenda: AgendaItem[]; onUpdateSuccess: () => void }) {
  const [open, setOpen] = useState(false);

  const onSubmit = async (items: AgendaItem[]) => {
    try {
      await updateAgenda({ agenda: items }, id);
      toast.success("Agenda updated.");
      setOpen(false);
      onUpdateSuccess();
    } catch {
      toast.error("Can't update the agenda. Please try again.");
    }
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      title="Edit Agenda"
      className="sm:max-w-2xl"
      trigger={
        <Button className="h-11 rounded-full bg-green-ui px-5 hover:bg-green-ui/90">
          <Pencil aria-hidden="true" /> Edit agenda
        </Button>
      }
    >
      {open && <AgendaEditor initial={agenda} submitLabel="Update" onSubmit={onSubmit} onCancel={() => setOpen(false)} />}
    </FormDialog>
  );
}

export default UpdateAgendaButton;
