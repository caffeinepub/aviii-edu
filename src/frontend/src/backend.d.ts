import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Resource {
    url: string;
    title: string;
    description: string;
    category: string;
}
export interface Course {
    id: string;
    title: string;
    duration: bigint;
    instructor: string;
    description: string;
    lessons: Array<string>;
    category: string;
    rating: number;
}
export interface UserProfile {
    name: string;
}
export interface Note {
    title: string;
    content: string;
    timestamp: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createNote(noteId: string, title: string, content: string): Promise<void>;
    deleteNote(noteId: string): Promise<void>;
    enrollInCourse(courseId: string): Promise<void>;
    getAllCourses(): Promise<Array<Course>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCourseById(courseId: string): Promise<Course>;
    getEnrolledCourses(): Promise<Array<Course>>;
    getLessonsCompleted(): Promise<bigint>;
    getNotes(): Promise<Array<Note>>;
    getResourcesByCategory(category: string): Promise<Array<Resource>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    markLessonCompleted(lessonId: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
