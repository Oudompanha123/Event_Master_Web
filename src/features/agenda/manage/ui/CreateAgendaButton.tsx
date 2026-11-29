"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import createAgenda from "@/entities/agenda/api/createAgendaAction";
import { Button } from "@/shared/ui/kit/button";
import { FormDialog } from "@/shared/ui/form-dialog";
import { AgendaEditor, type AgendaItem } from "./AgendaEditor";

/** "Create agenda" for an event that has none yet. */
export function CreateAgendaButton({ id, onSaveSuccess }: { id: string | number; onSaveSuccess: () => void }) {
  const [open, setOpen] = useState(false);

  const onSubmit = async (agenda: AgendaItem[]) => {
    try {
      await createAgenda({ agenda }, id);
      toast.success("Agenda created.");
      setOpen(false);
      onSaveSuccess();
    } catch {
      toast.error("Can't create the agenda. Please try again.");
    }
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      title="Create Agenda"
      className="sm:max-w-2xl"
      trigger={
        <Button className="h-11 rounded-full px-5">
          <Plus aria-hidden="true" /> Create agenda
        </Button>
      }
    >
      {open && <AgendaEditor submitLabel="Save" onSubmit={onSubmit} onCancel={() => setOpen(false)} />}
    </FormDialog>
  );
}

export default CreateAgendaButton;
