"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  // SheetDescription, // Not needed for links/buttons
} from "@/components/ui/sheet";
import { ModeToggle } from "@/components/ui/toggle-button";
import LoadingBar, { useLoadingBar } from "react-top-loading-bar";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    setProgress(30);

    setTimeout(() => {
      setProgress(70);
    },100);

    setTimeout(() => {
      setProgress(100)
    }, 800);

  }, [pathname]);


  useEffect(() => {
    setTimeout(() => {
      setProgress(0);
    }, 900);
  }, []);
  return (
    <nav className="p-4 bg-background/50 sticky top-0 border-b backdrop-blur z-10">
      <LoadingBar
        color="#2c19a8"
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              AtharvBlog
            </Link>
          </div>
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center  space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 hover:scale-105 hover:font-semibold transition-all duration-200"
              style={{
                transition:
                  "color 0.2s, text-decoration 0.2s, font-weight 0.2s",
              }}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-blue-600 hover:scale-105 hover:font-semibold transition-all duration-200"
              style={{
                transition:
                  "color 0.2s, text-decoration 0.2s, font-weight 0.2s",
              }}
            >
              About
            </Link>
            <Link
              href="/blog"
              className="text-gray-700 hover:text-blue-600 hover:scale-105 hover:font-semibold transition-all duration-200"
              style={{
                transition:
                  "color 0.2s, text-decoration 0.2s, font-weight 0.2s",
              }}
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-blue-600 hover:scale-105 hover:font-semibold transition-all duration-200"
              style={{
                transition:
                  "color 0.2s, text-decoration 0.2s, font-weight 0.2s",
              }}
            >
              Contact
            </Link>

            <div className="flex items-center">
              <Button
                className="mx-1 transition-all duration-200 hover:bg-gray-100"
                variant="outline"
              >
                Login
              </Button>
              <Button
                className="mx-1 transition-all duration-200 hover:bg-gray-100"
                variant="outline"
              >
                SignUp
              </Button>
              <ModeToggle />
            </div>
          </div>

          {/* Hamburger Icon */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger className="focus:outline-none">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>AtharvBlog</SheetTitle>
                  {/* <SheetDescription>
                    ... only use for text, not for divs/links/buttons
                  </SheetDescription> */}
                  <div className="flex flex-col gap-5 mt-4">
                    <Link
                      href="/"
                      className="text-gray-700 hover:text-blue-600"
                    >
                      Home
                    </Link>
                    <Link
                      href="/about"
                      className="text-gray-700 hover:text-blue-600"
                    >
                      About
                    </Link>
                    <Link
                      href="/blog"
                      className="text-gray-700 hover:text-blue-600"
                    >
                      Blog
                    </Link>
                    <Link
                      href="/contact"
                      className="text-gray-700 hover:text-blue-600"
                    >
                      Contact
                    </Link>
                    <div className="flex items-center">
                      <Button className="mx-1 text-xs" variant="outline">
                        Login
                      </Button>
                      <Button className="mx-1 text-xs" variant="outline">
                        SignUp
                      </Button>
                      <ModeToggle />
                    </div>
                  </div>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}