"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BookOpen, LogIn, UserPlus, Star, Shield, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useAuthStore } from "@/lib/auth-store";

export default function Home() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 text-center">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <BookOpen className="mx-auto h-16 w-16 text-primary mb-4" />
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                Your Digital Journal
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Capture your thoughts, track your moods, and reflect on your journey with our 
                modern, secure, and beautiful journaling application.
              </p>
            </div>
            
            <div className="flex items-center justify-center gap-4 mb-16">
              <Button asChild size="lg">
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Get Started
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/signup">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Sign Up
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Features
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need for a complete journaling experience
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card>
                <CardHeader>
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Secure & Private</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Your thoughts are protected with industry-standard security.
                    JWT authentication ensures only you can access your entries.
                  </CardDescription>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Zap className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Modern & Fast</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Built with React 19 and Next.js 15 for lightning-fast performance
                    and the latest web technologies.
                  </CardDescription>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Star className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Mood Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Track your emotions with each entry and gain insights into
                    your emotional patterns over time.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Start Your Journaling Journey
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Join thousands of users who have found peace and clarity through journaling.
                Your story matters.
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/signup">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Create Account
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
