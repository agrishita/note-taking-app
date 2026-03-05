import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Note } from "@/contexts/NotesContext";
import { X, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface NoteEditorProps {
  note: Note;
  onSave: (title: string, content: string, tags: string[]) => void;
}

export default function NoteEditor({ note, onSave }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>(note.tags);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    setTags(note.tags);
    setTagInput("");
    setIsDirty(false);
  }, [note.id]);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    setIsDirty(true);
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setIsDirty(true);
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase();
      if (!tags.includes(newTag)) {
        setTags([...tags, newTag]);
        setIsDirty(true);
      }
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
    setIsDirty(true);
  };

  const handleSave = () => {
    if (!title.trim()) {
      toast.error("Title cannot be empty");
      return;
    }
    onSave(title, content, tags);
    setIsDirty(false);
  };

  const formattedDate = new Date(note.updatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Editor Header */}
      <div className="border-b border-border bg-card p-4 flex items-center justify-between">
        <div className="flex-1">
          <Input
            value={title}
            onChange={handleTitleChange}
            placeholder="Note title..."
            className="text-2xl font-bold border-0 bg-transparent p-0 placeholder:text-muted-foreground focus-visible:ring-0"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Last updated {formattedDate}
          </p>
        </div>
        <Button
          onClick={handleSave}
          disabled={!isDirty}
          className="ml-4 bg-accent hover:bg-accent/90 text-accent-foreground disabled:opacity-50"
        >
          <Save className="w-4 h-4 mr-2" />
          Save
        </Button>
      </div>

      {/* Tags Section */}
      <div className="border-b border-border bg-card px-4 py-3">
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map((tag) => (
            <div
              key={tag}
              className="inline-flex items-center gap-2 px-3 py-1 bg-secondary text-secondary-foreground rounded text-sm"
            >
              #{tag}
              <button
                onClick={() => handleRemoveTag(tag)}
                className="hover:text-foreground transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
        <Input
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          onKeyDown={handleAddTag}
          placeholder="Add tag (press Enter)..."
          className="text-sm bg-background border-border"
        />
      </div>

      {/* Editor Content */}
      <div className="flex-1 overflow-hidden p-6">
        <Textarea
          value={content}
          onChange={handleContentChange}
          placeholder="Start typing your note..."
          className="h-full border-0 bg-transparent resize-none focus-visible:ring-0 p-0 text-base leading-relaxed placeholder:text-muted-foreground"
        />
      </div>
    </div>
  );
}
