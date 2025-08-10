"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, BookOpen, TrendingUp, Calendar, Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JournalCard } from "@/components/journal/journal-card";
import { JournalForm } from "@/components/journal/journal-form";
import { JournalView } from "@/components/journal/journal-view";
import { useAuthStore } from "@/lib/auth-store";
import { apiClient, JournalEntry } from "@/lib/api";
import { toast } from "sonner";

export default function DashboardPage() {
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [greeting, setGreeting] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState<JournalEntry | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const { token, isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    fetchJournals();
    fetchGreeting();
  }, [isAuthenticated, token, router]);

  const fetchJournals = async () => {
    if (!token) return;

    setIsLoading(true);
    try {
      const response = await apiClient.getJournalEntries(token);
      if (response.error) {
        toast.error(response.error);
        if (response.error.includes("401") || response.error.includes("Unauthorized")) {
          // Token might be expired, redirect to login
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

  const fetchGreeting = async () => {
    if (!token) return;

    try {
      const response = await apiClient.getUserGreeting(token);
      if (response.data && !response.error) {
        setGreeting(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch greeting:", error);
    }
  };

  const handleCreateJournal = async (data: any) => {
    if (!token) return;

    setIsSubmitting(true);
    try {
      let response;
      if (selectedJournal) {
        // Update existing journal entry using PUT API
        response = await apiClient.updateJournalEntry(token, selectedJournal.id, data);
        if (response.error) {
          toast.error(response.error);
        } else {
          toast.success("Journal entry updated successfully!");
          fetchJournals(); // Refresh the list
          setIsFormOpen(false);
          setSelectedJournal(null); // Clear selected journal
        }
      } else {
        // Create new journal entry using POST API
        response = await apiClient.createJournalEntry(token, data);
        if (response.error) {
          toast.error(response.error);
        } else {
          toast.success("Journal entry created successfully!");
          fetchJournals(); // Refresh the list
          setIsFormOpen(false);
        }
      }
    } catch (error) {
      toast.error(selectedJournal ? "Failed to update journal entry" : "Failed to create journal entry");
      console.error("Journal operation error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditJournal = (journal: JournalEntry) => {
    setSelectedJournal(journal);
    setIsFormOpen(true);
  };

  const handleViewJournal = (journal: JournalEntry) => {
    setSelectedJournal(journal);
    setIsViewOpen(true);
  };

  const handleDeleteJournal = async (id: string) => {
    if (!token) return;

    try {
      const response = await apiClient.deleteJournalEntry(token, id);
      if (response.error) {
        toast.error(response.error);
      } else {
        fetchJournals(); // Refresh the list
      }
    } catch (error) {
      toast.error("Failed to delete journal entry");
      console.error("Delete journal error:", error);
    }
  };

  const getJournalStats = () => {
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

    return {
      totalEntries,
      sentimentCounts,
      mostCommonSentiment,
    };
  };

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  const stats = getJournalStats();
  const recentJournals = journals.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user?.userName}! 👋
          </h1>
          {greeting ? (
            <div className="space-y-2">
              <p className="text-lg text-muted-foreground">
                {greeting}
              </p>
              <p className="text-sm text-muted-foreground">
                Here's an overview of your journaling journey
              </p>
            </div>
          ) : (
            <p className="text-muted-foreground">
              Here's an overview of your journaling journey
            </p>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalEntries}</div>
              <p className="text-xs text-muted-foreground">
                Keep writing to track your progress
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Most Common Mood</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.mostCommonSentiment.sentiment}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.mostCommonSentiment.count} entries
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {journals.filter(j => {
                  const entryDate = new Date(j.date);
                  const now = new Date();
                  return entryDate.getMonth() === now.getMonth() && 
                         entryDate.getFullYear() === now.getFullYear();
                }).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Entries this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Streak</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Coming Soon</div>
              <p className="text-xs text-muted-foreground">
                Writing streak feature
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Journals Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Recent Entries</h2>
              <p className="text-muted-foreground">
                Your latest thoughts and reflections
              </p>
            </div>
            <Button onClick={() => {
              setSelectedJournal(null);
              setIsFormOpen(true);
            }}>
              <Plus className="mr-2 h-4 w-4" />
              New Entry
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-4 w-[200px]" />
                    <Skeleton className="h-4 w-[150px]" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-[80%]" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : recentJournals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentJournals.map((journal) => (
                <JournalCard
                  key={journal.id}
                  journal={journal}
                  onEdit={handleEditJournal}
                  onView={handleViewJournal}
                  onDelete={handleDeleteJournal}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No journal entries yet</h3>
                <p className="text-muted-foreground text-center mb-4">
                  Start your journaling journey by creating your first entry
                </p>
                <Button onClick={() => {
                  setSelectedJournal(null);
                  setIsFormOpen(true);
                }}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create First Entry
                </Button>
              </CardContent>
            </Card>
          )}

          {recentJournals.length > 0 && journals.length > 6 && (
            <div className="text-center mt-6">
              <Button 
                variant="outline" 
                onClick={() => router.push("/journals")}
              >
                View All Entries ({journals.length})
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Journal Form Dialog */}
      <JournalForm
        open={isFormOpen}
        onOpenChange={(open) => {
          setIsFormOpen(open);
          if (!open) {
            setSelectedJournal(null); // Clear selected journal when dialog closes
          }
        }}
        onSubmit={handleCreateJournal}
        initialData={selectedJournal}
        isLoading={isSubmitting}
      />

      {/* Journal View Dialog */}
      <JournalView
        journal={selectedJournal}
        open={isViewOpen}
        onOpenChange={setIsViewOpen}
        onEdit={handleEditJournal}
      />
    </div>
  );
}