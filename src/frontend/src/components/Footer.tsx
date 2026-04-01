import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import {
  Github,
  GraduationCap,
  Linkedin,
  Twitter,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  const handleSubscribe = () => {
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("You're subscribed! Check your inbox.");
    setEmail("");
  };

  return (
    <footer className="bg-navy text-sidebar-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-white">EduLearn</span>
            </div>
            <p className="text-sm text-sidebar-foreground/70 leading-relaxed mb-6">
              Empowering learners worldwide with high-quality, accessible
              education for everyone.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sidebar-foreground/60 hover:text-teal transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sidebar-foreground/60 hover:text-teal transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sidebar-foreground/60 hover:text-teal transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sidebar-foreground/60 hover:text-teal transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm text-sidebar-foreground/70">
              <li>
                <Link
                  to="/courses"
                  className="hover:text-teal transition-colors"
                >
                  Browse Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/progress"
                  className="hover:text-teal transition-colors"
                >
                  My Progress
                </Link>
              </li>
              <li>
                <Link to="/notes" className="hover:text-teal transition-colors">
                  Study Notes
                </Link>
              </li>
              <li>
                <span className="cursor-pointer hover:text-teal transition-colors">
                  Certifications
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-sidebar-foreground/70">
              <li>
                <span className="cursor-pointer hover:text-teal transition-colors">
                  About Us
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-teal transition-colors">
                  Careers
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-teal transition-colors">
                  Blog
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-teal transition-colors">
                  Contact
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4">Stay Updated</h3>
            <p className="text-sm text-sidebar-foreground/70 mb-4">
              Get new courses and learning resources delivered to your inbox.
            </p>
            <div className="flex flex-col gap-2">
              <Input
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                data-ocid="footer.input"
              />
              <Button
                className="bg-teal hover:bg-teal/90 text-white"
                onClick={handleSubscribe}
                data-ocid="footer.primary_button"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-sidebar-foreground/50">
          <p>
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              className="hover:text-teal transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-4">
            <span className="cursor-pointer hover:text-teal transition-colors">
              Privacy Policy
            </span>
            <span className="cursor-pointer hover:text-teal transition-colors">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
