"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { profile } from "@/data/profile";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Full-time role");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "opened">("idle");
  const [errorText, setErrorText] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorText("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );

    setStatus("opened");
    setErrorText("");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-2 border-ink bg-light-surface-container-lowest shadow-brutal-lg p-gutter-xl flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-ink">Send a note</h2>
        <span className="inline-block border-2 border-ink bg-paper px-gutter-sm py-gutter-xs font-mono text-mono-sm uppercase">
          {"// INQUIRY"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="contact-name" className="font-mono text-mono-sm uppercase text-ink">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full border-2 border-ink bg-paper px-gutter-md py-gutter-sm font-body text-body-md text-ink placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor="contact-email" className="font-mono text-mono-sm uppercase text-ink">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full border-2 border-ink bg-paper px-gutter-md py-gutter-sm font-body text-body-md text-ink placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary"
          />
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="contact-topic" className="font-mono text-mono-sm uppercase text-ink">
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full border-2 border-ink bg-paper px-gutter-md py-gutter-sm font-body text-body-md text-ink focus:outline-none focus:ring-2 focus:ring-light-primary"
        >
          <option value="Full-time role">Full-time role</option>
          <option value="Freelance / contract">Freelance / contract</option>
          <option value="Project collaboration">Project collaboration</option>
          <option value="General question">General question</option>
        </select>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="contact-message" className="font-mono text-mono-sm uppercase text-ink">
          Project or Question
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share context, timeline, or role details..."
          className="w-full border-2 border-ink bg-paper px-gutter-md py-gutter-sm font-body text-body-md text-ink placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-light-primary resize-y"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="border-2 border-ink bg-panel-yellow px-gutter-md py-gutter-xs font-mono text-mono-sm text-ink">
          {errorText}
        </p>
      )}

      {status === "opened" && (
        <p role="status" className="border-2 border-ink bg-panel-mint px-gutter-md py-gutter-xs font-mono text-mono-sm text-ink">
          Your email client should open with this draft addressed to {profile.email}.
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-gutter-sm rounded-sm border-2 border-ink bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg shadow-brutal brutal-interactive hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Send Inquiry</span>
        </button>

        <span className="font-mono text-mono-sm text-light-on-surface-variant">
          Opens your email app ({profile.timezone})
        </span>
      </div>
    </form>
  );
}
