import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Course, Note, Resource } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllCourses() {
  const { actor, isFetching } = useActor();
  return useQuery<Course[]>({
    queryKey: ["courses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCourses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCourseById(courseId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Course>({
    queryKey: ["course", courseId],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getCourseById(courseId);
    },
    enabled: !!actor && !isFetching && !!courseId,
  });
}

export function useGetEnrolledCourses() {
  const { actor, isFetching } = useActor();
  return useQuery<Course[]>({
    queryKey: ["enrolledCourses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEnrolledCourses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEnrollInCourse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (courseId: string) => {
      if (!actor) throw new Error("No actor");
      return actor.enrollInCourse(courseId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["enrolledCourses"] });
    },
  });
}

export function useGetResources(category?: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Resource[]>({
    queryKey: ["resources", category ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      if (category) return actor.getResourcesByCategory(category);
      const [ebooks, videos, community] = await Promise.all([
        actor.getResourcesByCategory("ebook"),
        actor.getResourcesByCategory("video"),
        actor.getResourcesByCategory("community"),
      ]);
      return [...ebooks, ...videos, ...community];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetNotes() {
  const { actor, isFetching } = useActor();
  return useQuery<Note[]>({
    queryKey: ["notes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNotes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      noteId,
      title,
      content,
    }: { noteId: string; title: string; content: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.createNote(noteId, title, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}

export function useDeleteNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (noteId: string) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteNote(noteId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}

export function useGetLessonsCompleted() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["lessonsCompleted"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getLessonsCompleted();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkLessonCompleted() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (lessonId: string) => {
      if (!actor) throw new Error("No actor");
      return actor.markLessonCompleted(lessonId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lessonsCompleted"] });
    },
  });
}
