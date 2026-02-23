import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";
import type { 
  ContactSubmission, 
  Testimonial, 
  Faculty, 
  Course, 
  Event, 
  GalleryItem 
} from "../backend.d";

// Contact Form Submission
export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      courseInterest: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.submitContactForm(
        data.name,
        data.email,
        data.phone,
        data.courseInterest,
        data.message
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactSubmissions"] });
    },
  });
}

// Get All Testimonials
export function useGetAllTestimonials() {
  const { actor, isFetching } = useActor();
  
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get Featured Testimonials
export function useGetFeaturedTestimonials() {
  const { actor, isFetching } = useActor();
  
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get All Faculty
export function useGetAllFaculty() {
  const { actor, isFetching } = useActor();
  
  return useQuery<Faculty[]>({
    queryKey: ["faculty"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFaculty();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get Featured Faculty
export function useGetFeaturedFaculty() {
  const { actor, isFetching } = useActor();
  
  return useQuery<Faculty[]>({
    queryKey: ["faculty", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedFaculty();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get All Courses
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

// Get Courses by Category
export function useGetCoursesByCategory(category: string) {
  const { actor, isFetching } = useActor();
  
  return useQuery<Course[]>({
    queryKey: ["courses", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCoursesByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

// Get All Events
export function useGetAllEvents() {
  const { actor, isFetching } = useActor();
  
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEvents();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get Events by Category
export function useGetEventsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  
  return useQuery<Event[]>({
    queryKey: ["events", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEventsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

// Get All Gallery Items
export function useGetAllGalleryItems() {
  const { actor, isFetching } = useActor();
  
  return useQuery<GalleryItem[]>({
    queryKey: ["gallery"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGalleryItems();
    },
    enabled: !!actor && !isFetching,
  });
}

// Get Gallery Items by Category
export function useGetGalleryItemsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  
  return useQuery<GalleryItem[]>({
    queryKey: ["gallery", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGalleryItemsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}
