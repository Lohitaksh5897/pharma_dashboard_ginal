
"use client";

import { useState } from "react";
import NextLink from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function AnnouncementsPage() {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  const handleSend = () => {
    if (!message.trim()) {
      toast({
        variant: "destructive",
        title: "Message is empty",
        description: "Please write a message before sending.",
      });
      return;
    }
    setIsSending(true);
    // Simulate sending announcement
    setTimeout(() => {
      try {
        toast({
          title: "Announcement Sent",
          description: "Your message has been broadcast to all users.",
        });
        setMessage("");
      } catch (e) {
        toast({
          variant: "destructive",
          title: "Failed to send",
          description: "An unexpected error occurred. Please try again.",
        });
      } finally {
        setIsSending(false);
      }
    }, 1000);
  };

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <Button asChild variant="outline" size="sm" className="mb-4">
        <NextLink href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </NextLink>
      </Button>
      <div className="flex justify-center">
        <Card className="w-full max-w-2xl shadow-lg">
          <CardHeader>
            <CardTitle>Create Announcement</CardTitle>
            <CardDescription>
              Compose a message to broadcast to all users in the system.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full gap-2">
              <Label htmlFor="message">Your Message</Label>
              <Textarea
                id="message"
                placeholder="Type your announcement here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[150px]"
                disabled={isSending}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleSend} disabled={isSending} className="w-full">
              {isSending ? (
                "Sending..."
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send Announcement
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
