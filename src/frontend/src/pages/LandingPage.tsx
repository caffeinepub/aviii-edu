import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronRight,
  PlayCircle,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetAllCourses, useGetResources } from "../hooks/useQueries";

const STATIC_COURSES = [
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
  },
];

const STATIC_RESOURCES = [
  {
    title: "E-Books Library",
    description:
      "Access 500+ curated e-books covering every major subject — from programming to philosophy.",
    category: "ebook",
    image: "/assets/generated/resource-ebooks.dim_600x300.jpg",
    count: "500+ books",
  },
  {
    title: "Video Tutorials",
    description:
      "Learn at your own pace with hands-on video walkthroughs by industry professionals.",
    category: "video",
    image: "/assets/generated/resource-videos.dim_600x300.jpg",
    count: "1200+ videos",
  },
  {
    title: "Study Community",
    description:
      "Connect with fellow learners worldwide, join study groups and collaborative projects.",
    category: "community",
    image: "/assets/generated/resource-community.dim_600x300.jpg",
    count: "50K+ members",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i <= Math.floor(rating)
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
      <span className="text-xs font-semibold text-foreground ml-1">
        {rating}
      </span>
    </div>
  );
}

function CourseCard({
  course,
  index,
}: { course: (typeof STATIC_COURSES)[0]; index: number }) {
  const categoryColors: Record<string, string> = {
    "Web Development": "bg-blue-50 text-blue-700",
    "Data Science": "bg-purple-50 text-purple-700",
    Design: "bg-pink-50 text-pink-700",
    Business: "bg-green-50 text-green-700",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition-shadow group"
      data-ocid={`courses.item.${index + 1}`}
    >
      <div className="relative h-44 overflow-hidden">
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
      <div className="p-5">
        <StarRating rating={course.rating} />
        <h3 className="mt-2 font-semibold text-foreground leading-snug line-clamp-2">
          {course.title}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {course.duration}h · {course.lessons} lessons
        </p>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="h-6 w-6 rounded-full bg-teal-light flex items-center justify-center text-teal text-xs font-bold">
              {course.instructor[0]}
            </div>
            <span className="text-xs text-muted-foreground">
              {course.instructor}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            {(course.students / 1000).toFixed(1)}k students
          </span>
        </div>
        <Link to="/courses">
          <Button
            variant="outline"
            size="sm"
            className="mt-4 w-full rounded-xl border-teal text-teal hover:bg-teal hover:text-white transition-colors"
            data-ocid={`courses.secondary_button.${index + 1}`}
          >
            View Course
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

export default function LandingPage() {
  const { identity, login } = useInternetIdentity();
  const isLoggedIn = !!identity;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main>
        {/* ── Hero ── */}
        <section
          className="relative min-h-[480px] flex items-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-education.dim_1600x600.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-navy/70" />
          <div className="relative container mx-auto px-4 lg:px-8 py-20 text-white text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-teal/20 text-teal border-teal/30 text-sm px-4 py-1">
                🎓 Over 200,000 learners worldwide
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5 max-w-3xl mx-auto">
                Unlock Your Potential with{" "}
                <span className="text-teal">Expert-Led</span> Learning
              </h1>
              <p className="text-lg text-white/80 max-w-xl mx-auto mb-8 leading-relaxed">
                Discover thousands of courses, track your progress, and join a
                global community of passionate learners.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/courses">
                  <Button
                    size="lg"
                    className="rounded-full bg-teal hover:bg-teal/90 text-white px-8"
                    data-ocid="hero.primary_button"
                  >
                    Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white text-white hover:bg-white hover:text-navy px-8"
                  onClick={login}
                  data-ocid="hero.secondary_button"
                >
                  Sign Up Free
                </Button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-14 flex flex-wrap justify-center gap-8"
            >
              {[
                { icon: BookOpen, label: "Courses", value: "2,400+" },
                { icon: Users, label: "Students", value: "200K+" },
                { icon: Award, label: "Certificates", value: "45K+" },
                { icon: TrendingUp, label: "Success Rate", value: "94%" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex flex-col items-center">
                  <Icon className="h-5 w-5 text-teal mb-1" />
                  <span className="text-2xl font-bold text-white">{value}</span>
                  <span className="text-xs text-white/60">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── Featured Courses ── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Featured Courses
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Hand-picked courses taught by industry experts. Start learning
                today with lifetime access.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STATIC_COURSES.map((course, i) => (
                <CourseCard key={course.id} course={course} index={i} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/courses">
                <Button
                  variant="outline"
                  className="rounded-full border-teal text-teal hover:bg-teal hover:text-white px-8"
                  data-ocid="courses.secondary_button"
                >
                  Browse All Courses <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Learning Progress Dashboard Preview ── */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Your Learning Progress
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Track every step of your journey. See what you've accomplished
                and what's next.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-card overflow-hidden max-w-5xl mx-auto"
              data-ocid="progress.panel"
            >
              <div className="flex h-full">
                {/* Sidebar */}
                <div className="hidden md:flex flex-col w-56 bg-navy text-sidebar-foreground p-5 gap-1">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-8 w-8 rounded-full bg-teal flex items-center justify-center text-sm font-bold text-white">
                      A
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Alex Morgan
                      </p>
                      <p className="text-xs text-sidebar-foreground/50">
                        Pro Learner
                      </p>
                    </div>
                  </div>
                  {[
                    "Dashboard",
                    "My Courses",
                    "Progress",
                    "Notes",
                    "Community",
                  ].map((item, i) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm cursor-pointer ${
                        i === 0
                          ? "bg-teal/20 text-teal font-medium"
                          : "text-sidebar-foreground/60 hover:bg-white/5"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                {/* Main dashboard area */}
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        Welcome back, Alex! 👋
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        You have 3 lessons remaining today
                      </p>
                    </div>
                    <Link to={isLoggedIn ? "/progress" : "/courses"}>
                      <Button
                        size="sm"
                        className="bg-teal text-white hover:bg-teal/90 rounded-full"
                        data-ocid="progress.primary_button"
                      >
                        Continue Learning
                      </Button>
                    </Link>
                  </div>

                  {/* Stat cards */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                      {
                        label: "Courses Enrolled",
                        value: "7",
                        color: "text-teal",
                      },
                      {
                        label: "Lessons Completed",
                        value: "134",
                        color: "text-purple-600",
                      },
                      {
                        label: "Hours Learned",
                        value: "89h",
                        color: "text-orange-500",
                      },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="bg-muted rounded-xl p-4">
                        <p className={`text-2xl font-bold ${color}`}>{value}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Progress bars */}
                  <div className="space-y-4">
                    {[
                      {
                        title: "Complete Web Development Bootcamp",
                        progress: 68,
                        color: "bg-teal",
                      },
                      {
                        title: "Data Science & Machine Learning A–Z",
                        progress: 35,
                        color: "bg-purple-500",
                      },
                      {
                        title: "UI/UX Design Masterclass 2026",
                        progress: 90,
                        color: "bg-pink-500",
                      },
                    ].map(({ title, progress }) => (
                      <div key={title}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-foreground truncate mr-4">
                            {title}
                          </span>
                          <span className="text-muted-foreground shrink-0">
                            {progress}%
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {!isLoggedIn && (
              <div className="text-center mt-8">
                <p className="text-muted-foreground mb-4">
                  Sign in to track your real progress
                </p>
                <Button
                  className="rounded-full bg-teal text-white hover:bg-teal/90 px-8"
                  onClick={login}
                  data-ocid="progress.secondary_button"
                >
                  Get Started Free
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* ── Resources ── */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Explore Resources
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Everything you need to accelerate your learning journey in one
                place.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STATIC_RESOURCES.map((resource, i) => (
                <motion.div
                  key={resource.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition-shadow"
                  data-ocid={`resources.item.${i + 1}`}
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={resource.image}
                      alt={resource.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <Badge
                      variant="outline"
                      className="border-teal text-teal mb-3"
                    >
                      {resource.count}
                    </Badge>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {resource.description}
                    </p>
                    <Button
                      variant="ghost"
                      className="text-teal hover:bg-teal-light p-0 h-auto font-medium"
                      data-ocid={`resources.secondary_button.${i + 1}`}
                    >
                      Explore now <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="py-20 bg-teal">
          <div className="container mx-auto px-4 lg:px-8 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <PlayCircle className="h-12 w-12 mx-auto mb-4 text-white/80" />
              <h2 className="text-3xl font-bold mb-4">
                Ready to Start Learning?
              </h2>
              <p className="text-white/80 max-w-lg mx-auto mb-8">
                Join over 200,000 students already learning on EduLearn. Your
                next breakthrough is one course away.
              </p>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white text-white hover:bg-white hover:text-teal px-8"
                onClick={login}
                data-ocid="cta.primary_button"
              >
                Start for Free Today <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
