"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, Shield, Calendar, BookOpen, Settings, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useAuthStore } from "@/lib/auth-store";
import { apiClient, JournalEntry } from "@/lib/api";
import { toast } from "sonner";
import { format } from "date-fns";

export default function ProfilePage() {
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { user, isAuthenticated, token } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    if (token) {
      fetchJournals();
    }
  }, [isAuthenticated, token, router]);

  const fetchJournals = async () => {
    if (!token) return;

    setIsLoading(true);
    try {
      const response = await apiClient.getJournalEntries(token);
      if (response.error) {
        toast.error(response.error);
        if (response.error.includes("401") || response.error.includes("Unauthorized")) {
          router.push("/login");
        }
      } else {
        setJournals(response.data || []);
      }
    } catch (error) {
      toast.error("Failed to fetch journals");
      console.error("Fetch journals error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated || !user) {
    return null; // Will redirect
  }

  const isAdmin = user.roles?.includes("ADMIN");

  // Calculate statistics
  const totalEntries = journals.length;
  const sentimentCounts = journals.reduce((acc, journal) => {
    const sentiment = journal.sentiment || "NEUTRAL";
    acc[sentiment] = (acc[sentiment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostCommonSentiment = Object.entries(sentimentCounts).reduce(
    (max, [sentiment, count]) => 
      count > max.count ? { sentiment, count } : max,
    { sentiment: "NEUTRAL", count: 0 }
  );

  const thisMonthEntries = journals.filter(j => {
    const entryDate = new Date(j.date);
    const now = new Date();
    return entryDate.getMonth() === now.getMonth() && 
           entryDate.getFullYear() === now.getFullYear();
  }).length;

  const recentJournals = journals.slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                  <User className="h-8 w-8" />
                  {user.userName}'s Profile
                </h1>
                <p className="text-muted-foreground">
                  Your journaling journey and account overview
                </p>
              </div>
              <Button onClick={() => router.push("/settings")}>
                <Settings className="h-4 w-4 mr-2" />
                Edit Settings
              </Button>
            </div>
          </div>

          {/* User Info Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Username</span>
                    </div>
                    <span className="text-sm font-medium">{user.userName}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Email</span>
                    </div>
                    <span className="text-sm font-medium">
                      {user.email || "Not set"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Account Type</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isAdmin && <Shield className="h-4 w-4 text-primary" />}
                      <span className="text-sm font-medium">
                        {isAdmin ? "Administrator" : "Regular User"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Total Entries</span>
                    </div>
                    <span className="text-sm font-medium">{totalEntries}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">This Month</span>
                    </div>
                    <span className="text-sm font-medium">{thisMonthEntries}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Most Common Mood</span>
                    </div>
                    <span className="text-sm font-medium">{mostCommonSentiment.sentiment}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Admin Section */}
          {isAdmin && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Administrator Access
                </CardTitle>
                <CardDescription>
                  You have administrator privileges to manage the system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => router.push("/admin")}
                  className="w-full sm:w-auto"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Go to Admin Panel
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Recent Journals */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Journal Entries</CardTitle>
                  <CardDescription>
                    Your latest thoughts and reflections
                  </CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => router.push("/journals")}
                >
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="p-4 border rounded-lg">
                      <div className="h-4 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded w-3/4"></div>
                    </div>
                  ))}
                </div>
              ) : recentJournals.length > 0 ? (
                <div className="space-y-3">
                  {recentJournals.map((journal) => (
                    <div
                      key={journal.id}
                      className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => router.push(`/journals?view=${journal.id}`)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{journal.title}</h4>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(journal.date), "MMM d, yyyy")}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {journal.content}
                      </p>
                      {journal.sentiment && (
                        <div className="mt-2">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-muted">
                            {journal.sentiment}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No journal entries yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start your journaling journey by creating your first entry
                  </p>
                  <Button onClick={() => router.push("/dashboard")}>
                    Go to Dashboard
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}