"use client";

import React, { useState, useRef, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

// EmailJS configuration (replace with your actual values)
const EMAILJS_SERVICE_ID = "service_eibq4qb";
const EMAILJS_TEMPLATE_ID = "template_0t0pj4v";
const EMAILJS_PUBLIC_KEY = "jFpB1m3tkne8zl-FD";

// Framer motion animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

export function ContactSection() {
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (loading) return;
      setLoading(true);

      const form = e.currentTarget;
      const formData = new FormData(form);

      // Match EmailJS template variable names exactly
      const data = {
        from_name: formData.get("name")?.toString().trim(),
        reply_to: formData.get("email")?.toString().trim(),
        subject: formData.get("subject")?.toString().trim(),
        message: formData.get("message")?.toString().trim(),
      };

      // Basic field validation
      if (!data.from_name || !data.reply_to || !data.subject || !data.message) {
        toast.error("Please fill in all required fields.");
        setLoading(false);
        return;
      }

      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          data,
          EMAILJS_PUBLIC_KEY
        );

        toast.success("Message sent successfully!");
        form.reset();
      } catch (error: any) {
        toast.error(error?.text || "Sending failed. Please try again.");
        console.error("EmailJS error:", error);
      } finally {
        setLoading(false);
      }
    },
    [loading]
  );

  return (
    <section id="contact" className="scroll-mt-20 py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
        >
          <div className="md:flex md:flex-row-reverse md:items-center md:gap-6">
            {/* Left Side - SVG Image */}
            <div className="hidden md:flex w-full max-w-xs items-center justify-center">
              <img
                src="/donate2.svg"
                alt="Coffee Chat"
                className="h-full w-auto max-w-full object-contain"
              />
            </div>

            {/* Right Side - Form */}
            <Card className="flex-1 p-5 glass-effect-premium shadow-premium-lg border-primary/5 hover-lift flex flex-col">
              <div className="flex flex-col items-center mb-3">
                <MessageSquare className="h-7 w-7 text-primary" />
                <h2 className="text-2xl font-bold tracking-tight text-foreground mt-2">
                  Let's Connect
                </h2>
                <p className="text-foreground/60 text-center max-w-sm mt-1.5 text-xs md:text-sm font-light">
                  Have an idea, opportunity, or just want to discuss engineering? I'd love to hear from you.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-2.5 flex flex-col h-full"
                ref={formRef}
              >
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-xs font-semibold text-foreground">
                      Name
                    </label>
                    <Input
                      name="name"
                      id="name"
                      placeholder="John Doe"
                      required
                      className="glass-effect border-primary/10 bg-background/40 text-foreground placeholder:text-foreground/40 focus:border-primary/50 text-xs h-8"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="email" className="text-xs font-semibold text-foreground">
                      Email
                    </label>
                    <Input
                      name="email"
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                      className="glass-effect border-primary/10 bg-background/40 text-foreground placeholder:text-foreground/40 focus:border-primary/50 text-xs h-8"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label htmlFor="subject" className="text-xs font-semibold text-foreground">
                    Subject
                  </label>
                  <Input
                    name="subject"
                    id="subject"
                    placeholder="Project Inquiry"
                    required
                    className="glass-effect border-primary/10 bg-background/40 text-foreground placeholder:text-foreground/40 focus:border-primary/50 text-xs h-8"
                  />
                </div>
                <div className="space-y-1 flex-1">
                  <label htmlFor="message" className="text-xs font-semibold text-foreground">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    id="message"
                    placeholder="Tell me about your project..."
                    required
                    className="min-h-[100px] glass-effect border-primary/10 bg-background/40 text-foreground placeholder:text-foreground/40 focus:border-primary/50 resize-none text-xs"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full flex items-center justify-center text-xs h-8"
                  disabled={loading}
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      <MessageSquare className="mr-1.5 h-3.5 w-3.5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
