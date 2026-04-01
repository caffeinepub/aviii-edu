import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ChevronDown, GraduationCap, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isLoggedIn = !!identity;

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-nav">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" data-ocid="nav.link">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">
            EduLearn
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          <Link
            to="/courses"
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/70 hover:text-teal transition-colors rounded-lg hover:bg-teal-light"
            data-ocid="courses.link"
          >
            Courses <ChevronDown className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/70 hover:text-teal transition-colors rounded-lg hover:bg-teal-light"
            data-ocid="resources.link"
          >
            Resources <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <Link
            to="/progress"
            className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-teal transition-colors rounded-lg hover:bg-teal-light"
            data-ocid="progress.link"
          >
            My Progress
          </Link>
          <Link
            to="/notes"
            className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-teal transition-colors rounded-lg hover:bg-teal-light"
            data-ocid="notes.link"
          >
            Notes
          </Link>
        </nav>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            className="p-2 text-foreground/60 hover:text-teal transition-colors"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Welcome back!
              </span>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-teal text-teal hover:bg-teal hover:text-white"
                onClick={clear}
                data-ocid="nav.secondary_button"
              >
                Log Out
              </Button>
            </div>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-teal text-teal hover:bg-teal hover:text-white"
                onClick={login}
                disabled={isLoggingIn}
                data-ocid="nav.secondary_button"
              >
                {isLoggingIn ? "Logging in..." : "Log In"}
              </Button>
              <Button
                size="sm"
                className="rounded-full bg-teal text-white hover:bg-teal/90"
                onClick={login}
                disabled={isLoggingIn}
                data-ocid="nav.primary_button"
              >
                Sign Up
              </Button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-white px-4 py-4 flex flex-col gap-2"
          >
            <Link
              to="/courses"
              className="py-2 font-medium text-foreground/70"
              onClick={() => setMobileOpen(false)}
              data-ocid="mobile.courses.link"
            >
              Courses
            </Link>
            <Link
              to="/progress"
              className="py-2 font-medium text-foreground/70"
              onClick={() => setMobileOpen(false)}
              data-ocid="mobile.progress.link"
            >
              My Progress
            </Link>
            <Link
              to="/notes"
              className="py-2 font-medium text-foreground/70"
              onClick={() => setMobileOpen(false)}
              data-ocid="mobile.notes.link"
            >
              Notes
            </Link>
            <div className="flex gap-2 pt-2">
              {isLoggedIn ? (
                <Button
                  variant="outline"
                  className="flex-1 rounded-full border-teal text-teal"
                  onClick={clear}
                >
                  Log Out
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 rounded-full border-teal text-teal"
                    onClick={login}
                    data-ocid="mobile.nav.secondary_button"
                  >
                    Log In
                  </Button>
                  <Button
                    className="flex-1 rounded-full bg-teal text-white"
                    onClick={login}
                    data-ocid="mobile.nav.primary_button"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
