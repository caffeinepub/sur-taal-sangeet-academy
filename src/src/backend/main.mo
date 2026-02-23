import List "mo:core/List";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Time "mo:core/Time";
import VarArray "mo:core/VarArray";
import Map "mo:core/Map";

actor {
  // TYPES & MODULES
  // Contact Form Submission
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    courseInterest : Text;
    message : Text;
    timestamp : Time.Time;
  };

  // Course
  type Course = {
    id : Nat;
    name : Text;
    category : Text; // "music" or "dance"
    description : Text;
    duration : Text;
    certificationInfo : Text;
  };

  // Faculty
  type Faculty = {
    name : Text;
    role : Text;
    bio : Text;
    specialization : Text;
    imageRef : Text;
    featured : Bool;
  };

  // Testimonial
  type Testimonial = {
    studentName : Text;
    courseTaken : Text;
    testimonialText : Text;
    rating : Nat;
    date : Time.Time;
    featured : Bool;
  };

  // Event
  type Event = {
    name : Text;
    date : Time.Time;
    description : Text;
    category : Text; // "performance" | "competition" | "ceremony"
    imageRefs : [Text];
  };

  // Gallery Item
  type GalleryItem = {
    title : Text;
    category : Text; // "class" | "performance" | "practice" | "ceremony"
    imageRef : Text;
    date : Time.Time;
  };

  // DATA STORAGE
  let contactSubmissions = List.empty<ContactSubmission>();
  var courses = List.empty<Course>();
  let faculty = List.empty<Faculty>();
  let testimonials = List.empty<Testimonial>();
  let events = List.empty<Event>();
  let gallery = List.empty<GalleryItem>();

  var nextCourseId = 1;

  // CONTACT FORM METHODS
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, courseInterest : Text, message : Text) : async Bool {
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      courseInterest;
      message;
      timestamp = Time.now();
    };

    contactSubmissions.add(submission);
    true;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.toArray();
  };

  // COURSE MANAGEMENT
  public shared ({ caller }) func addCourse(name : Text, category : Text, description : Text, duration : Text, certificationInfo : Text) : async Nat {
    let course : Course = {
      id = nextCourseId;
      name;
      category;
      description;
      duration;
      certificationInfo;
    };
    courses.add(course);
    nextCourseId += 1;
    course.id;
  };

  public query ({ caller }) func getAllCourses() : async [Course] {
    courses.toArray();
  };

  public query ({ caller }) func getCoursesByCategory(category : Text) : async [Course] {
    courses.filter(func(c) { c.category == category }).toArray();
  };

  // FACULTY MANAGEMENT
  public shared ({ caller }) func addFaculty(name : Text, role : Text, bio : Text, specialization : Text, imageRef : Text, featured : Bool) : async () {
    let facultyMember : Faculty = {
      name;
      role;
      bio;
      specialization;
      imageRef;
      featured;
    };
    faculty.add(facultyMember);
  };

  public query ({ caller }) func getAllFaculty() : async [Faculty] {
    faculty.toArray();
  };

  public query ({ caller }) func getFeaturedFaculty() : async [Faculty] {
    faculty.filter(func(f) { f.featured }).toArray();
  };

  // TESTIMONIALS MANAGEMENT
  public shared ({ caller }) func addTestimonial(studentName : Text, courseTaken : Text, testimonialText : Text, rating : Nat, featured : Bool) : async () {
    let testimonial : Testimonial = {
      studentName;
      courseTaken;
      testimonialText;
      rating;
      date = Time.now();
      featured;
    };
    testimonials.add(testimonial);
  };

  public query ({ caller }) func getAllTestimonials() : async [Testimonial] {
    testimonials.toArray();
  };

  public query ({ caller }) func getFeaturedTestimonials() : async [Testimonial] {
    testimonials.filter(func(t) { t.featured }).toArray();
  };

  // EVENTS & ACHIEVEMENTS
  public shared ({ caller }) func addEvent(name : Text, description : Text, category : Text, imageRefs : [Text]) : async () {
    let event : Event = {
      name;
      date = Time.now();
      description;
      category;
      imageRefs;
    };
    events.add(event);
  };

  public query ({ caller }) func getAllEvents() : async [Event] {
    events.toArray();
  };

  public query ({ caller }) func getEventsByCategory(category : Text) : async [Event] {
    events.filter(func(e) { e.category == category }).toArray();
  };

  // GALLERY MANAGEMENT
  public shared ({ caller }) func addGalleryItem(title : Text, category : Text, imageRef : Text) : async () {
    let item : GalleryItem = {
      title;
      category;
      imageRef;
      date = Time.now();
    };
    gallery.add(item);
  };

  public query ({ caller }) func getAllGalleryItems() : async [GalleryItem] {
    gallery.toArray();
  };

  public query ({ caller }) func getGalleryItemsByCategory(category : Text) : async [GalleryItem] {
    gallery.filter(func(g) { g.category == category }).toArray();
  };
};
