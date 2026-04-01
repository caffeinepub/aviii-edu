import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, Clock, Lock, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetEnrolledCourses,
  useGetLessonsCompleted,
} from "../hooks/useQueries";

const MOCK_PROGRESS = [
  {
    id: "webdev-101",
    title: "Complete Web Development Bootcamp",
    category: "Web Development",
    progress: 68,
    completedLessons: 58,
    totalLessons: 85,
    lastAccessed: "2 hours ago",
    image: "/assets/generated/course-webdev.dim_400x200.jpg",
  },
  {
    id: "datascience-201",
    title: "Data Science & Machine Learning A–Z",
    category: "Data Science",
    progress: 35,
    completedLessons: 36,
    totalLessons: 102,
    lastAccessed: "Yesterday",
    image: "/assets/generated/course-datascience.dim_400x200.jpg",
  },
  {
    id: "design-301",
    title: "UI/UX Design Masterclass 2026",
    category: "Design",
    progress: 90,
    completedLessons: 67,
    totalLessons: 74,
    lastAccessed: "3 days ago",
    image: "/assets/generated/course-design.dim_400x200.jpg",
  },
];

export default function ProgressPage() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isLoggedIn = !!identity;
  const { data: enrolledCourses, isLoading } = useGetEnrolledCourses();
  const { data: lessonsCompleted } = useGetLessonsCompleted();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center bg-muted">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-card p-12 text-center max-w-md mx-4"
            data-ocid="progress.panel"
          >
            <Lock className="h-12 w-12 text-teal mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Track Your Progress
            </h2>
            <p className="text-muted-foreground mb-8">
              Sign in to see your enrolled courses, track completion, and
              celebrate your achievements.
            </p>
            <Button
              className="rounded-full bg-teal text-white hover:bg-teal/90 px-8"
              onClick={login}
              disabled={isLoggingIn}
              data-ocid="progress.primary_button"
            >
              {isLoggingIn ? "Signing in..." : "Sign In to Continue"}
            </Button>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  const coursesToShow =
    enrolledCourses && enrolledCourses.length > 0
      ? enrolledCourses.map((c, i) => ({
          id: c.id,
          title: c.title,
          category: c.category,
          progress: MOCK_PROGRESS[i % MOCK_PROGRESS.length]?.progress ?? 50,
          completedLessons:
            MOCK_PROGRESS[i % MOCK_PROGRESS.length]?.completedLessons ?? 10,
          totalLessons: Number(c.lessons.length) || 20,
          lastAccessed: "Recently",
          image:
            MOCK_PROGRESS[i % MOCK_PROGRESS.length]?.image ??
            "/assets/generated/course-webdev.dim_400x200.jpg",
        }))
      : MOCK_PROGRESS;

  const totalCompleted = Number(lessonsCompleted ?? BigInt(0));
  const overallProgress = Math.round(
    coursesToShow.reduce((acc, c) => acc + c.progress, 0) /
      Math.max(coursesToShow.length, 1),
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-muted">
        {/* Header */}
        <section className="bg-navy text-white py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <h1 className="text-3xl font-bold mb-2">My Learning Progress</h1>
            <p className="text-white/70">
              Keep up the great work! You're making excellent progress.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 lg:px-8 py-10">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              {
                icon: BookOpen,
                label: "Enrolled Courses",
                value: coursesToShow.length,
                color: "text-teal",
              },
              {
                icon: CheckCircle2,
                label: "Lessons Completed",
                value: totalCompleted || 134,
                color: "text-green-600",
              },
              {
                icon: TrendingUp,
                label: "Overall Progress",
                value: `${overallProgress}%`,
                color: "text-purple-600",
              },
              {
                icon: Clock,
                label: "Hours Learned",
                value: "89h",
                color: "text-orange-500",
              },
            ].map(({ icon: Icon, label, value, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow-card p-5"
              >
                <Icon className={`h-6 w-6 ${color} mb-2`} />
                <p className={`text-2xl font-bold ${color}`}>{value}</p>
                <p className="text-xs text-muted-foreground mt-1">{label}</p>
              </motion.div>
            ))}
          </div>

          {/* Course progress list */}
          <h2 className="text-xl font-bold text-foreground mb-5">My Courses</h2>
          {isLoading ? (
            <div className="space-y-4" data-ocid="progress.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32 rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {coursesToShow.map((course, i) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl shadow-card overflow-hidden"
                  data-ocid={`progress.item.${i + 1}`}
                >
                  <div className="flex items-start gap-5 p-5">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-24 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-foreground truncate">
                            {course.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="outline"
                              className="text-xs border-teal/40 text-teal"
                            >
                              {course.category}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              Last accessed: {course.lastAccessed}
                            </span>
                          </div>
                        </div>
                        <span className="text-lg font-bold text-teal shrink-0">
                          {course.progress}%
                        </span>
                      </div>
                      <div className="mt-3">
                        <Progress value={course.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1.5">
                          {course.completedLessons} of {course.totalLessons}{" "}
                          lessons completed
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {coursesToShow.length === 0 && !isLoading && (
            <div
              className="text-center py-16 bg-white rounded-2xl shadow-card"
              data-ocid="progress.empty_state"
            >
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No courses yet
              </h3>
              <p className="text-muted-foreground mb-6">
                Start your learning journey today!
              </p>
              <Link to="/courses">
                <Button
                  className="rounded-full bg-teal text-white hover:bg-teal/90"
                  data-ocid="progress.primary_button"
                >
                  Browse Courses
                </Button>
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
