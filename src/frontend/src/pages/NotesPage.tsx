import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Loader2, Lock, PlusCircle, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCreateNote, useDeleteNote, useGetNotes } from "../hooks/useQueries";

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp);
  if (ms > 1e15) return new Date(ms / 1_000_000).toLocaleDateString();
  if (ms > 1e12) return new Date(ms / 1_000).toLocaleDateString();
  return new Date(ms).toLocaleDateString();
}

export default function NotesPage() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isLoggedIn = !!identity;
  const { data: notes, isLoading } = useGetNotes();
  const createNote = useCreateNote();
  const deleteNote = useDeleteNote();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleCreate = async () => {
    if (!title.trim() || !content.trim()) {
      toast.error("Please fill in both title and content.");
      return;
    }
    const noteId = `note-${Date.now()}`;
    try {
      await createNote.mutateAsync({
        noteId,
        title: title.trim(),
        content: content.trim(),
      });
      toast.success("Note saved!");
      setTitle("");
      setContent("");
    } catch {
      toast.error("Failed to save note.");
    }
  };

  const handleDelete = async (noteId: string) => {
    try {
      await deleteNote.mutateAsync(noteId);
      toast.success("Note deleted.");
    } catch {
      toast.error("Failed to delete note.");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center bg-muted">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-card p-12 text-center max-w-md mx-4"
            data-ocid="notes.panel"
          >
            <Lock className="h-12 w-12 text-teal mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Your Study Notes
            </h2>
            <p className="text-muted-foreground mb-8">
              Sign in to create, view, and manage your personal study notes.
            </p>
            <Button
              className="rounded-full bg-teal text-white hover:bg-teal/90 px-8"
              onClick={login}
              disabled={isLoggingIn}
              data-ocid="notes.primary_button"
            >
              {isLoggingIn ? "Signing in..." : "Sign In to Continue"}
            </Button>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  const SAMPLE_NOTES = [
    {
      title: "React Hooks Summary",
      content:
        "useState manages local state. useEffect handles side effects. useCallback memoizes functions. useMemo memoizes computed values. Custom hooks let you reuse stateful logic across components.",
      timestamp: BigInt(Date.now()),
    },
    {
      title: "CSS Grid vs Flexbox",
      content:
        "Grid: two-dimensional layout, ideal for page structure. Flexbox: one-dimensional, great for component alignment. Use Grid for overall layout, Flexbox for component internals.",
      timestamp: BigInt(Date.now() - 86400000),
    },
    {
      title: "Python Data Types",
      content:
        "int, float, str, bool, list, tuple, dict, set. Lists are mutable, tuples are immutable. Dicts store key-value pairs. Sets store unique unordered values.",
      timestamp: BigInt(Date.now() - 172800000),
    },
  ];

  const displayNotes = notes && notes.length > 0 ? notes : SAMPLE_NOTES;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-muted">
        {/* Header */}
        <section className="bg-navy text-white py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <h1 className="text-3xl font-bold mb-2">Study Notes</h1>
            <p className="text-white/70">
              Capture key learnings and review them anytime.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Create note form */}
            <div className="lg:col-span-1">
              <div
                className="bg-white rounded-2xl shadow-card p-6 sticky top-24"
                data-ocid="notes.panel"
              >
                <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-teal" /> New Note
                </h2>
                <div className="space-y-3">
                  <Input
                    placeholder="Note title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="rounded-xl"
                    data-ocid="notes.input"
                  />
                  <Textarea
                    placeholder="Write your notes here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={6}
                    className="rounded-xl resize-none"
                    data-ocid="notes.textarea"
                  />
                  <Button
                    className="w-full rounded-xl bg-teal text-white hover:bg-teal/90"
                    onClick={handleCreate}
                    disabled={createNote.isPending}
                    data-ocid="notes.submit_button"
                  >
                    {createNote.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                        Saving...
                      </>
                    ) : (
                      "Save Note"
                    )}
                  </Button>
                  {createNote.isSuccess && (
                    <p
                      className="text-xs text-green-600 text-center"
                      data-ocid="notes.success_state"
                    >
                      Note saved successfully!
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Notes list */}
            <div className="lg:col-span-2">
              {isLoading ? (
                <div className="space-y-4" data-ocid="notes.loading_state">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-36 rounded-2xl" />
                  ))}
                </div>
              ) : displayNotes.length === 0 ? (
                <div
                  className="bg-white rounded-2xl shadow-card p-12 text-center"
                  data-ocid="notes.empty_state"
                >
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No notes yet
                  </h3>
                  <p className="text-muted-foreground">
                    Start capturing your learning insights!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {displayNotes.map((note, i) => {
                      const noteId = `note-${i}`;
                      return (
                        <motion.div
                          key={noteId}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ delay: i * 0.05 }}
                          className="bg-white rounded-2xl shadow-card p-6"
                          data-ocid={`notes.item.${i + 1}`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <h3 className="font-semibold text-foreground mb-1 truncate">
                                {note.title}
                              </h3>
                              <p className="text-xs text-muted-foreground mb-3">
                                {formatDate(note.timestamp)}
                              </p>
                              <p className="text-sm text-foreground/70 leading-relaxed line-clamp-4">
                                {note.content}
                              </p>
                            </div>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="shrink-0 text-destructive hover:bg-destructive/10 rounded-xl"
                                  data-ocid={`notes.delete_button.${i + 1}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent data-ocid="notes.dialog">
                                <AlertDialogHeader>
                                  <AlertDialogTitle>
                                    Delete Note?
                                  </AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This will permanently delete "{note.title}".
                                    This action cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel data-ocid="notes.cancel_button">
                                    Cancel
                                  </AlertDialogCancel>
                                  <AlertDialogAction
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    onClick={() => handleDelete(noteId)}
                                    data-ocid="notes.confirm_button"
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
