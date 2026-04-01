import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Set "mo:core/Set";
import Text "mo:core/Text";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Order "mo:core/Order";

actor {
  module Course {
    public func compareById(c1 : Course, c2 : Course) : Order.Order {
      Text.compare(c1.id, c2.id);
    };
  };

  public type EnrollCourseInput = {
    id : Text;
    title : Text;
    description : Text;
    category : Text;
    instructor : Text;
    duration : Nat;
    rating : Float;
    lessons : [Text];
  };

  public type Course = {
    id : Text;
    title : Text;
    description : Text;
    category : Text;
    instructor : Text;
    duration : Nat;
    rating : Float;
    lessons : [Text];
  };

  type CourseInternal = {
    id : Text;
    title : Text;
    description : Text;
    category : Text;
    instructor : Text;
    duration : Nat;
    rating : Float;
    lessons : [Text];
  };

  module Resource {
    public func compareByTitle(r1 : Resource, r2 : Resource) : Order.Order {
      Text.compare(r1.title, r2.title);
    };
  };

  public type Resource = {
    title : Text;
    description : Text;
    category : Text;
    url : Text;
  };

  public type Note = {
    title : Text;
    content : Text;
    timestamp : Int;
  };

  public type ProgressStats = {
    totalLessons : Nat;
    completedLessons : Nat;
    progressPercentage : Float;
  };

  public type UserProfile = {
    name : Text;
  };

  let courseSeedData : [CourseInternal] = [
    {
      id = "course_1";
      title = "Intro to Motoko";
      description = "Learn the basics of Motoko on the Internet Computer";
      category = "Programming";
      instructor = "Alice Motoko";
      duration = 5;
      rating = 4.5;
      lessons = ["Variables", "Functions", "Actors"];
    },
    {
      id = "course_2";
      title = "Web Development Fundamentals";
      description = "Build web apps with frontend and backend";
      category = "Web Development";
      instructor = "John Spencer";
      duration = 7;
      rating = 4.7;
      lessons = ["HTML", "CSS", "JavaScript"];
    },
  ];

  let resourceSeedData = [
    {
      title = "Internet Computer Docs";
      description = "Official documentation for the IC";
      category = "Blockchain";
      url = "https://internetcomputer.org/docs";
    },
    {
      title = "Motoko Reference";
      description = "Language reference guide";
      category = "Programming";
      url = "https://github.com/dfinity/examples";
    },
  ];

  let courses = Map.fromIter<Text, CourseInternal>(courseSeedData.map(func(c) { (c.id, c) }).values());

  let resources = Map.fromIter<Text, Resource>(resourceSeedData.map(func(r) { (r.title, r) }).values());

  let enrolledCourses = Map.empty<Principal, Set.Set<Text>>();

  let lessonProgress = Map.empty<Principal, Map.Map<Text, Bool>>();

  let userNotes = Map.empty<Principal, Map.Map<Text, Note>>();

  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Course Functions
  public query ({ caller }) func getAllCourses() : async [Course] {
    courses.values().toArray().sort(Course.compareById).map(
      func(courseInternal) {
        {
          id = courseInternal.id;
          title = courseInternal.title;
          description = courseInternal.description;
          category = courseInternal.category;
          instructor = courseInternal.instructor;
          duration = courseInternal.duration;
          rating = courseInternal.rating;
          lessons = courseInternal.lessons;
        };
      }
    );
  };

  public query ({ caller }) func getCourseById(courseId : Text) : async Course {
    switch (courses.get(courseId)) {
      case (null) { Runtime.trap("Course not found") };
      case (?courseInternal) {
        {
          id = courseInternal.id;
          title = courseInternal.title;
          description = courseInternal.description;
          category = courseInternal.category;
          instructor = courseInternal.instructor;
          duration = courseInternal.duration;
          rating = courseInternal.rating;
          lessons = courseInternal.lessons;
        };
      };
    };
  };

  public shared ({ caller }) func enrollInCourse(courseId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can enroll in courses");
    };
    if (not courses.containsKey(courseId)) { Runtime.trap("Course not found") };
    let userEnrolled = switch (enrolledCourses.get(caller)) {
      case (null) { Set.empty<Text>() };
      case (?set) { set };
    };
    if (userEnrolled.contains(courseId)) { Runtime.trap("Already enrolled in this course") };
    userEnrolled.add(courseId);
    enrolledCourses.add(caller, userEnrolled);
  };

  public query ({ caller }) func getEnrolledCourses() : async [Course] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view enrolled courses");
    };
    switch (enrolledCourses.get(caller)) {
      case (null) { [] };
      case (?set) {
        set.toArray().filterMap(
          func(courseId) {
            switch (courses.get(courseId)) {
              case (null) { null };
              case (?courseInternal) {
                ?{
                  id = courseInternal.id;
                  title = courseInternal.title;
                  description = courseInternal.description;
                  category = courseInternal.category;
                  instructor = courseInternal.instructor;
                  duration = courseInternal.duration;
                  rating = courseInternal.rating;
                  lessons = courseInternal.lessons;
                };
              };
            };
          }
        );
      };
    };
  };

  // Resource Functions
  public query ({ caller }) func getResourcesByCategory(category : Text) : async [Resource] {
    resources.values().toArray().sort(Resource.compareByTitle).filter(
      func(resource) { resource.category == category }
    );
  };

  // Progress Functions
  public shared ({ caller }) func markLessonCompleted(lessonId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark lessons as completed");
    };
    let userProgress = switch (lessonProgress.get(caller)) {
      case (null) { Map.empty<Text, Bool>() };
      case (?map) { map };
    };
    userProgress.add(lessonId, true);
    lessonProgress.add(caller, userProgress);
  };

  public query ({ caller }) func getLessonsCompleted() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view lesson progress");
    };
    switch (lessonProgress.get(caller)) {
      case (null) { 0 };
      case (?map) { map.size() };
    };
  };

  // Notes Functions
  public shared ({ caller }) func createNote(noteId : Text, title : Text, content : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create notes");
    };
    let userNotesMap = switch (userNotes.get(caller)) {
      case (null) { Map.empty<Text, Note>() };
      case (?map) { map };
    };
    let note : Note = {
      title;
      content;
      timestamp = 0;
    };
    userNotesMap.add(noteId, note);
    userNotes.add(caller, userNotesMap);
  };

  public query ({ caller }) func getNotes() : async [Note] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view notes");
    };
    switch (userNotes.get(caller)) {
      case (null) { [] };
      case (?map) { map.values().toArray() };
    };
  };

  public shared ({ caller }) func deleteNote(noteId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete notes");
    };
    switch (userNotes.get(caller)) {
      case (null) { Runtime.trap("No notes to delete") };
      case (?map) {
        if (not map.containsKey(noteId)) { Runtime.trap("Note not found") };
        map.remove(noteId);
        userNotes.add(caller, map);
      };
    };
  };
};
