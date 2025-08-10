"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search, Filter, SortAsc, SortDesc } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JournalCard } from "@/components/journal/journal-card";
import { JournalForm } from "@/components/journal/journal-form";
import { JournalView } from "@/components/journal/journal-view";
import { useAuthStore } from "@/lib/auth-store";
import { apiClient, JournalEntry } from "@/lib/api";
import { toast } from "sonner";

export default function JournalsPage() {
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [filteredJournals, setFilteredJournals] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState<JournalEntry | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");

  const router = useRouter();
  const { token, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    fetchJournals();
  }, [isAuthenticated, token, router]);

  useEffect(() => {
    filterAndSortJournals();
  }, [journals, searchQuery, sentimentFilter, sortOrder]);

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

  const filterAndSortJournals = () => {
    let filtered = [...journals];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (journal) =>
          journal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          journal.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sentiment filter
    if (sentimentFilter !== "all") {
      filtered = filtered.filter(
        (journal) => (journal.sentiment || "NEUTRAL").toLowerCase() === sentimentFilter.toLowerCase()
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
    });

    setFilteredJournals(filtered);
  };

  const handleCreateJournal = async (data: any) => {
    if (!token) return;

    setIsSubmitting(true);
    try {
      const response = await apiClient.createJournalEntry(token, data);
      if (response.error) {
        toast.error(response.error);
      } else {
        toast.success("Journal entry created successfully!");
        fetchJournals();
        setIsFormOpen(false);
      }
    } catch (error) {
      toast.error("Failed to create journal entry");
      console.error("Create journal error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateJournal = async (data: any) => {
    if (!token || !selectedJournal) return;

    setIsSubmitting(true);
    try {
      const response = await apiClient.updateJournalEntry(
        token,
        selectedJournal.id,
        data
      );
      if (response.error) {
        toast.error(response.error);
      } else {
        toast.success("Journal entry updated successfully!");
        fetchJournals();
        setIsFormOpen(false);
        setSelectedJournal(null);
      }
    } catch (error) {
      toast.error("Failed to update journal entry");
      console.error("Update journal error:", error);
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
        fetchJournals();
      }
    } catch (error) {
      toast.error("Failed to delete journal entry");
      console.error("Delete journal error:", error);
    }
  };

  const handleFormSubmit = selectedJournal ? handleUpdateJournal : handleCreateJournal;

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Journals</h1>
            <p className="text-muted-foreground">
              All your journal entries in one place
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

        {/* Filters and Search */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Filter & Search</CardTitle>
            <CardDescription>
              Find specific entries using search and filters
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search journal entries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Sentiment Filter */}
              <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by mood" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Moods</SelectItem>
                  <SelectItem value="happy">😊 Happy</SelectItem>
                  <SelectItem value="sad">😢 Sad</SelectItem>
                  <SelectItem value="angry">😠 Angry</SelectItem>
                  <SelectItem value="anxious">😰 Anxious</SelectItem>
                </SelectContent>
              </Select>

              {/* Sort Order */}
              <Button
                variant="outline"
                onClick={() => setSortOrder(sortOrder === "desc" ? "asc" : "desc")}
                className="w-full sm:w-auto"
              >
                {sortOrder === "desc" ? (
                  <SortDesc className="mr-2 h-4 w-4" />
                ) : (
                  <SortAsc className="mr-2 h-4 w-4" />
                )}
                {sortOrder === "desc" ? "Newest First" : "Oldest First"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        {!isLoading && (
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredJournals.length} of {journals.length} entries
              {searchQuery && ` for "${searchQuery}"`}
              {sentimentFilter !== "all" && ` with ${sentimentFilter} mood`}
            </p>
          </div>
        )}

        {/* Journal Entries */}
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
        ) : filteredJournals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJournals.map((journal) => (
              <JournalCard
                key={journal.id}
                journal={journal}
                onEdit={handleEditJournal}
                onView={handleViewJournal}
                onDelete={handleDeleteJournal}
              />
            ))}
          </div>
        ) : searchQuery || sentimentFilter !== "all" ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Search className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No entries found</h3>
              <p className="text-muted-foreground text-center mb-4">
                Try adjusting your search or filter criteria
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSentimentFilter("all");
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Plus className="h-12 w-12 text-muted-foreground mb-4" />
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
      </main>

      <Footer />

      {/* Journal Form Dialog */}
      <JournalForm
        open={isFormOpen}
        onOpenChange={(open) => {
          setIsFormOpen(open);
          if (!open) setSelectedJournal(null);
        }}
        onSubmit={handleFormSubmit}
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