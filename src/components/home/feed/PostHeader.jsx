// components/PostHeader.jsx
"use client";

import { useState } from "react";
import { useHomeApi } from "@/lib/api/home";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Flag, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PostHeader({ initiator, opponent, challengeId, battleId }) {
  const { reportContent } = useHomeApi();

  const [isReporting, setIsReporting] = useState(false);
  const [reportFeedback, setReportFeedback] = useState(null);
  const [selectedReason, setSelectedReason] = useState("");

  const reasons = [
    { value: "nudity_or_sexual_content", label: "Nudity / Sexual content" },
    { value: "hate_speech_or_discrimination", label: "Hate speech / Discrimination" },
    { value: "violence_or_gore", label: "Violence / Gore" },
    { value: "spam_or_scam", label: "Spam / Scam" },
    { value: "copyright_infringement", label: "Copyright violation" },
    { value: "other", label: "Other" },
  ];

  const handleReport = async () => {
    if (!selectedReason) {
      setReportFeedback("Please select a reason");
      return;
    }

    setIsReporting(true);
    setReportFeedback(null);

    const result = await reportContent({
      targetType: "battle",
      targetId: challengeId,
      battleId: battleId,
      reason: selectedReason,
      description: "", // you can add a textarea later if you want
    });

    if (result.success) {
      setReportFeedback("Report submitted successfully");
      setSelectedReason(""); // reset
    } else {
      setReportFeedback(result.message || "Failed to submit report");
    }

    setIsReporting(false);
  };

  const handleOpenChange = (open) => {
    if (!open) {
      setSelectedReason("");
      setReportFeedback(null);
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 p-4">
      <div className="flex items-center gap-3">
        <div className="relative flex">
          <Avatar className="z-10">
            <AvatarImage src={initiator?.avatar} />
            <AvatarFallback>{initiator?.username?.[0]}</AvatarFallback>
          </Avatar>

          <Avatar className="-ml-3 border-2 border-white dark:border-zinc-900">
            <AvatarImage src={opponent?.avatar} />
            <AvatarFallback>{opponent?.username?.[0]}</AvatarFallback>
          </Avatar>
        </div>

        <div className="text-sm font-semibold">
          {initiator?.username} <span className="text-zinc-400">vs</span> {opponent?.username}
        </div>
      </div>

      <Popover onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="p-1">
            <MoreVertical className="h-5 w-5 text-zinc-600 dark:text-zinc-300" />
          </Button>
        </PopoverTrigger>

        <PopoverContent align="end" className="w-72 p-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flag className="h-4 w-4 text-red-500" />
              <p className="text-sm font-medium">Report this battle</p>
            </div>

            <div className="space-y-1.5">
              {reasons.map((reason) => (
                <button
                  key={reason.value}
                  type="button"
                  onClick={() => setSelectedReason(reason.value)}
                  className={cn(
                    "w-full text-left px-3 py-2.5 text-sm rounded-md transition-colors",
                    selectedReason === reason.value
                      ? "bg-red-50 dark:bg-red-950/30 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800"
                      : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  )}
                >
                  {reason.label}
                </button>
              ))}
            </div>

            <Button
              onClick={handleReport}
              disabled={isReporting || !selectedReason}
              variant="destructive"
              size="sm"
              className="w-full"
            >
              {isReporting ? "Submitting..." : "Submit Report"}
            </Button>

            {reportFeedback && (
              <p
                className={cn(
                  "text-xs text-center",
                  reportFeedback.includes("success") ? "text-green-600" : "text-red-600"
                )}
              >
                {reportFeedback}
              </p>
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}