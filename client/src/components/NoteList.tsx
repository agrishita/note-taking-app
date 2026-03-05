import { Note } from "@/contexts/NotesContext";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NoteListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export default function NoteList({
  notes,
  selectedNoteId,
  onSelectNote,
  onDeleteNote,
}: NoteListProps) {
  return (
    <div className="divide-y divide-border">
      {notes.map((note) => (
        <div
          key={note.id}
          className={`p-4 cursor-pointer transition-colors border-l-2 ${
            selectedNoteId === note.id
              ? "bg-secondary border-l-accent"
              : "border-l-transparent hover:bg-secondary/50"
          }`}
          onClick={() => onSelectNote(note.id)}
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-foreground truncate flex-1 text-sm">
              {note.title || "Untitled Note"}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteNote(note.id);
              }}
              className="h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground truncate mb-2">
            {note.content || "No content"}
          </p>

          {note.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {note.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-2 py-0.5 bg-accent/10 text-accent text-xs rounded"
                >
                  #{tag}
                </span>
              ))}
              {note.tags.length > 2 && (
                <span className="text-xs text-muted-foreground">
                  +{note.tags.length - 2}
                </span>
              )}
            </div>
          )}

          <p className="text-xs text-muted-foreground mt-2">
            {new Date(note.updatedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>
      ))}
    </div>
  );
}
