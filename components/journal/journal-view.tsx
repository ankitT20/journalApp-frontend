"use client";

import { format } from "date-fns";
import { Calendar, Clock, Edit2, Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { JournalEntry } from "@/lib/api";

interface JournalViewProps {
  journal: JournalEntry | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (journal: JournalEntry) => void;
}

export function JournalView({
  journal,
  open,
  onOpenChange,
  onEdit,
}: JournalViewProps) {
  if (!journal) return null;

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return {
        date: format(date, "EEEE, MMMM dd, yyyy"),
        time: format(date, "HH:mm"),
      };
    } catch {
      return { date: "Invalid date", time: "" };
    }
  };

  const getSentimentEmoji = (sentiment?: string) => {
    switch (sentiment?.toUpperCase()) {
      case "HAPPY":
        return "😊";
      case "SAD":
        return "😢";
      case "ANGRY":
        return "😠";
      case "NEUTRAL":
        return "😐";
      default:
        return "📝";
    }
  };

  const getSentimentColor = (sentiment?: string) => {
    switch (sentiment?.toUpperCase()) {
      case "HAPPY":
        return "text-green-600 dark:text-green-400";
      case "SAD":
        return "text-blue-600 dark:text-blue-400";
      case "ANGRY":
        return "text-red-600 dark:text-red-400";
      case "NEUTRAL":
        return "text-gray-600 dark:text-gray-400";
      default:
        return "text-muted-foreground";
    }
  };

  const { date: formattedDate, time: formattedTime } = formatDate(journal.date);

  const handleEdit = () => {
    onEdit(journal);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-start justify-between space-x-4">
            <div className="flex-1">
              <DialogTitle className="text-xl flex items-center gap-2">
                <span className="text-2xl">
                  {getSentimentEmoji(journal.sentiment)}
                </span>
                {journal.title}
              </DialogTitle>
              <DialogDescription className="mt-2 flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formattedDate}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {formattedTime}
                </span>
                {journal.sentiment && (
                  <span className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    <span className={getSentimentColor(journal.sentiment)}>
                      {journal.sentiment.charAt(0) + journal.sentiment.slice(1).toLowerCase()}
                    </span>
                  </span>
                )}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Separator />

        <div className="flex-1 overflow-y-auto py-4">
          <div className="prose prose-sm max-w-none dark:prose-invert">
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {journal.content}
            </div>
          </div>
        </div>

        <Separator />

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={handleEdit}>
            <Edit2 className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}