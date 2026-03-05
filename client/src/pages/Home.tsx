import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNotes } from "@/contexts/NotesContext";
import { Plus, Search, Trash2, Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import NoteEditor from "@/components/NoteEditor";
import NoteList from "@/components/NoteList";

/**
 * Minimalist Zen Design Philosophy
 * - Warm sage green accent (#8B9D6F) for calm, natural feel
 * - Off-white background (#FAFAF8) with generous whitespace
 * - Serif headers (Playfair Display) + sans-serif body (Inter)
 * - Light theme for focus and clarity
 * - Smooth, subtle animations that don't distract
 */

export default function Home() {
  const { notes, addNote, updateNote, deleteNote } = useNotes();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const selectedNote = selectedNoteId ? notes.find((n) => n.id === selectedNoteId) : null;

  // Get all unique tags
  const allTags = Array.from(
    new Set(notes.flatMap((note) => note.tags))
  ).sort();

  // Filter notes based on search and tags
  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => note.tags.includes(tag));
    return matchesSearch && matchesTags;
  });

  const handleCreateNote = () => {
    const newNote = addNote({
      title: "Untitled Note",
      content: "",
      tags: [],
    });
    setSelectedNoteId(newNote.id);
    setIsCreating(true);
    toast.success("New note created");
  };

  const handleSaveNote = (title: string, content: string, tags: string[]) => {
    if (selectedNote) {
      updateNote(selectedNote.id, { title, content, tags });
      toast.success("Note saved");
    }
  };

  const handleDeleteNote = (id: string) => {
    deleteNote(id);
    if (selectedNoteId === id) {
      setSelectedNoteId(null);
    }
    toast.success("Note deleted");
  };

  const handleSelectNote = (id: string) => {
    setSelectedNoteId(id);
    setIsCreating(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container py-6">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Notes
          </h1>
          <p className="text-muted-foreground text-sm">
            Capture your thoughts with clarity and focus
          </p>
        </div>
      </header>

      <div className="flex h-[calc(100vh-120px)]">
        {/* Sidebar - Notes List */}
        <aside className="w-80 border-r border-border bg-card overflow-hidden flex flex-col">
          {/* Search and Create */}
          <div className="p-4 border-b border-border space-y-3">
            <Button
              onClick={handleCreateNote}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Note
            </Button>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-border"
              />
            </div>
          </div>

          {/* Tags Filter */}
          {allTags.length > 0 && (
            <div className="p-4 border-b border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-2">
                FILTER BY TAG
              </p>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() =>
                      setSelectedTags((prev) =>
                        prev.includes(tag)
                          ? prev.filter((t) => t !== tag)
                          : [...prev, tag]
                      )
                    }
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors ${
                      selectedTags.includes(tag)
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-muted"
                    }`}
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Notes List */}
          <div className="flex-1 overflow-y-auto">
            <NoteList
              notes={filteredNotes}
              selectedNoteId={selectedNoteId}
              onSelectNote={handleSelectNote}
              onDeleteNote={handleDeleteNote}
            />
          </div>

          {/* Empty State */}
          {filteredNotes.length === 0 && (
            <div className="flex-1 flex items-center justify-center p-4">
              <div className="text-center">
                <p className="text-muted-foreground text-sm">
                  {notes.length === 0
                    ? "No notes yet. Create one to get started."
                    : "No notes match your search."}
                </p>
              </div>
            </div>
          )}
        </aside>

        {/* Main Editor Area */}
        <main className="flex-1 overflow-hidden">
          {selectedNote ? (
            <NoteEditor
              note={selectedNote}
              onSave={handleSaveNote}
            />
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  {notes.length === 0
                    ? "Create your first note to get started"
                    : "Select a note to view or edit"}
                </p>
                {notes.length === 0 && (
                  <Button
                    onClick={handleCreateNote}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Note
                  </Button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
