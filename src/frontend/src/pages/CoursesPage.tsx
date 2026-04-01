import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useEnrollInCourse } from "../hooks/useQueries";

const ALL_COURSES = [
  {
    id: "webdev-101",
    title: "Complete Web Development Bootcamp",
    category: "Web Development",
    instructor: "Sarah Johnson",
    rating: 4.8,
    students: 24500,
    duration: 42,
    image: "/assets/generated/course-webdev.dim_400x200.jpg",
    lessons: 85,
    level: "Beginner",
    price: "Free",
  },
  {
    id: "datascience-201",
    title: "Data Science & Machine Learning A–Z",
    category: "Data Science",
    instructor: "Dr. Michael Chen",
    rating: 4.9,
    students: 18200,
    duration: 55,
    image: "/assets/generated/course-datascience.dim_400x200.jpg",
    lessons: 102,
    level: "Intermediate",
    price: "Free",
  },
  {
    id: "design-301",
    title: "UI/UX Design Masterclass 2026",
    category: "Design",
    instructor: "Emma Williams",
    rating: 4.7,
    students: 12800,
    duration: 38,
    image: "/assets/generated/course-design.dim_400x200.jpg",
    lessons: 74,
    level: "All Levels",
    price: "Free",
  },
  {
    id: "business-401",
    title: "Digital Marketing & Growth Hacking",
    category: "Business",
    instructor: "James Rodriguez",
    rating: 4.6,
    students: 9600,
    duration: 30,
    image: "/assets/generated/course-business.dim_400x200.jpg",
    lessons: 58,
    level: "Beginner",
    price: "Free",
  },
  {
    id: "python-501",
    title: "Python Programming from Zero to Hero",
    category: "Web Development",
    instructor: "Lisa Park",
    rating: 4.8,
    students: 31000,
    duration: 48,
    image: "/assets/generated/course-webdev.dim_400x200.jpg",
    lessons: 96,
    level: "Beginner",
    price: "Free",
  },
  {
    id: "ml-601",
    title: "Deep Learning & Neural Networks",
    category: "Data Science",
    instructor: "Dr. Wei Zhang",
    rating: 4.9,
    students: 8700,
    duration: 60,
    image: "/assets/generated/course-datascience.dim_400x200.jpg",
    lessons: 118,
    level: "Advanced",
    price: "Free",
  },
  {
    id: "brand-701",
    title: "Brand Design & Visual Identity",
    category: "Design",
    instructor: "Sofia Reyes",
    rating: 4.5,
    students: 6400,
    duration: 22,
    image: "/assets/generated/course-design.dim_400x200.jpg",
    lessons: 42,
    level: "Intermediate",
    price: "Free",
  },
  {
    id: "finance-801",
    title: "Personal Finance & Investing 101",
    category: "Business",
    instructor: "Mark Thompson",
    rating: 4.7,
    students: 14500,
    duration: 28,
    image: "/assets/generated/course-business.dim_400x200.jpg",
    lessons: 54,
    level: "Beginner",
    price: "Free",
  },
];

const CATEGORIES = [
  "All",
  "Web Development",
  "Data Science",
  "Design",
  "Business",
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i <= Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
        />
      ))}
      <span className="text-xs font-semibold ml-1">{rating}</span>
    </div>
  );
}

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const { identity } = useInternetIdentity();
  const enrollMutation = useEnrollInCourse();

  const filtered = ALL_COURSES.filter((c) => {
    const matchesCategory = activeTab === "All" || c.category === activeTab;
    const matchesSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleEnroll = async (courseId: string, title: string) => {
    if (!identity) {
      toast.error("Please log in to enroll in courses");
      return;
    }
    try {
      await enrollMutation.mutateAsync(courseId);
      toast.success(`Enrolled in "${title}"!`);
    } catch {
      toast.error("Failed to enroll. Please try again.");
    }
  };

  const categoryColors: Record<string, string> = {
    "Web Development": "bg-blue-50 text-blue-700",
    "Data Science": "bg-purple-50 text-purple-700",
    Design: "bg-pink-50 text-pink-700",
    Business: "bg-green-50 text-green-700",
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-muted">
        {/* Hero */}
        <section className="bg-navy py-14 text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Browse All Courses
            </h1>
            <p className="text-white/70 mb-6 max-w-lg">
              Explore our complete catalog of expert-crafted courses across
              every field.
            </p>
            <div className="relative max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
              <Input
                placeholder="Search courses or instructors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-full"
                data-ocid="courses.search_input"
              />
            </div>
          </div>
        </section>

        {/* Filters + Grid */}
        <section className="container mx-auto px-4 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-white shadow-xs h-10">
                {CATEGORIES.map((cat) => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    className="text-sm"
                    data-ocid="courses.tab"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <p className="text-sm text-muted-foreground">
              {filtered.length} courses found
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20" data-ocid="courses.empty_state">
              <p className="text-muted-foreground text-lg">
                No courses match your search.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((course, i) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition-shadow group"
                  data-ocid={`courses.item.${i + 1}`}
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[course.category] ?? "bg-gray-100 text-gray-700"}`}
                      >
                        {course.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <StarRating rating={course.rating} />
                    <h3 className="mt-2 font-semibold text-sm text-foreground line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {course.instructor} · {course.level}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {course.duration}h · {course.lessons} lessons
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Badge
                        variant="outline"
                        className="text-xs border-teal/40 text-teal"
                      >
                        {course.price}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {(course.students / 1000).toFixed(1)}k students
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      className="mt-3 w-full rounded-xl bg-teal text-white hover:bg-teal/90 text-xs"
                      onClick={() => handleEnroll(course.id, course.title)}
                      disabled={enrollMutation.isPending}
                      data-ocid={`courses.primary_button.${i + 1}`}
                    >
                      Enroll Now
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
