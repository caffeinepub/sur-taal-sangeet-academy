import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Testimonial {
    featured: boolean;
    studentName: string;
    date: Time;
    testimonialText: string;
    rating: bigint;
    courseTaken: string;
}
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    email: string;
    courseInterest: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface Event {
    imageRefs: Array<string>;
    date: Time;
    name: string;
    description: string;
    category: string;
}
export interface Faculty {
    bio: string;
    featured: boolean;
    name: string;
    role: string;
    imageRef: string;
    specialization: string;
}
export interface GalleryItem {
    title: string;
    date: Time;
    imageRef: string;
    category: string;
}
export interface Course {
    id: bigint;
    duration: string;
    name: string;
    description: string;
    certificationInfo: string;
    category: string;
}
export interface backendInterface {
    addCourse(name: string, category: string, description: string, duration: string, certificationInfo: string): Promise<bigint>;
    addEvent(name: string, description: string, category: string, imageRefs: Array<string>): Promise<void>;
    addFaculty(name: string, role: string, bio: string, specialization: string, imageRef: string, featured: boolean): Promise<void>;
    addGalleryItem(title: string, category: string, imageRef: string): Promise<void>;
    addTestimonial(studentName: string, courseTaken: string, testimonialText: string, rating: bigint, featured: boolean): Promise<void>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllCourses(): Promise<Array<Course>>;
    getAllEvents(): Promise<Array<Event>>;
    getAllFaculty(): Promise<Array<Faculty>>;
    getAllGalleryItems(): Promise<Array<GalleryItem>>;
    getAllTestimonials(): Promise<Array<Testimonial>>;
    getCoursesByCategory(category: string): Promise<Array<Course>>;
    getEventsByCategory(category: string): Promise<Array<Event>>;
    getFeaturedFaculty(): Promise<Array<Faculty>>;
    getFeaturedTestimonials(): Promise<Array<Testimonial>>;
    getGalleryItemsByCategory(category: string): Promise<Array<GalleryItem>>;
    submitContactForm(name: string, email: string, phone: string, courseInterest: string, message: string): Promise<boolean>;
}
