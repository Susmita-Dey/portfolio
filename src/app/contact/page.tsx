"use client";

import { Spotlight } from "@/components/ui/Spotlight";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";
import { sendEmail } from "@/utils/actions";
import Link from "next/link";
import { useState } from "react";
import { GiPaperPlane } from "react-icons/gi";
import {
  MdCall,
  MdEmail,
  MdMeetingRoom,
  MdNetworkPing,
  MdWorkspacesFilled,
} from "react-icons/md";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    price: "",
    company: "",
    message: "",
  });

  const { toast } = useToast();

  const [pending, setPending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);

    try {
      const result = await sendEmail(new FormData(e.currentTarget));
      if (!result.ok) {
        toast({
          variant: "destructive",
          title: "Error sending email",
          description:
            result.error ||
            "Kindly shoot an email directly to susmitadeybusiness@gmail.com.",
        });
        return;
      }

      toast({
        title: "Email sent successfully!",
        description: "I'll get back to you as soon as possible!",
      });
      setFormData({
        name: "",
        email: "",
        location: "",
        price: "",
        company: "",
        message: "",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Error sending email",
        description:
          "Kindly shoot an email directly to susmitadeybusiness@gmail.com.",
      });
    } finally {
      setPending(false);
    }
  };

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 md:px-8 min-h-screen pt-28 pb-16 flex justify-center items-center overflow-x-clip">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="blue" />
      <Toaster />
      <div className="grid grid-cols-1 md:grid-cols-12 w-full items-start gap-10 md:gap-12">
        {/* left side */}
        <div className="md:col-span-7 flex flex-col w-full space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Let&apos;s build an{" "}
            <span className="text-primary font-serif italic font-normal">
              awesome project
            </span>{" "}
            together!
          </h1>
          <form
            className="flex flex-col space-y-5 pt-4"
            onSubmit={handleSubmit}
          >
            {/* Honeypot field for spam bots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="flex flex-col space-y-2">
                <Label htmlFor="contact-name">Your name *</Label>
                <Input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  className="w-full"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col space-y-2">
                <Label htmlFor="contact-email">Your email *</Label>
                <Input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="john@doe.com"
                  className="w-full"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="flex flex-col space-y-2">
                <Label htmlFor="contact-location">Your location</Label>
                <Input
                  id="contact-location"
                  type="text"
                  name="location"
                  placeholder="Kolkata, India"
                  className="w-full"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>
              <div className="flex flex-col space-y-2">
                <Label htmlFor="contact-price">
                  Budget range (optional)
                </Label>
                <Input
                  id="contact-price"
                  type="text"
                  name="price"
                  placeholder="$1,500 USD"
                  className="w-full"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="flex flex-col space-y-2">
              <Label htmlFor="contact-company">Your company (optional)</Label>
              <Input
                id="contact-company"
                type="text"
                name="company"
                placeholder="ABC Company"
                className="w-full"
                value={formData.company}
                onChange={handleChange}
              />
            </div>
            <div className="flex flex-col space-y-2">
              <Label htmlFor="contact-message">Your message *</Label>
              <Textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project, role, or timeline..."
                rows={5}
                className="w-full"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <Button
              disabled={pending}
              type="submit"
              className="w-36 font-bold text-balance text-base hover:bg-purple-600"
            >
              {pending ? "Sending..." : "Send"}{" "}
              <GiPaperPlane className="mx-1 text-xl opacity-70 transition-all hover:translate-x-1 hover:-translate-y-1" />
            </Button>
          </form>
        </div>
        {/* right side */}
        <div className="md:col-span-5 flex flex-col w-full md:border-l md:border-black/10 md:dark:border-white/10 md:pl-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight pb-8">
            Get in touch.
          </h2>
          <div className="flex flex-col text-xl space-y-4">
            <span className="flex flex-col space-y-2">
              <span className="flex flex-row">
                <MdEmail className="mt-0.5 text-2xl mr-1" /> Email Us
              </span>
              <Link
                href="mailto:susmitadeybusiness@gmail.com"
                className="text-neutral-500 text-lg hover:underline hover:underline-offset-2 hover:text-inherit"
              >
                susmitadeybusiness@gmail.com
              </Link>
              <span className="flex flex-row gap-1">
                <Link
                  href="mailto:susmitadeywork@gmail.com"
                  className="text-neutral-500 text-lg hover:underline hover:underline-offset-2 hover:text-inherit"
                >
                  susmitadeywork@gmail.com
                </Link>
                <span className="text-base mt-0.5 italic">
                  {" "}
                  (For HR&apos;s and founders)
                </span>
              </span>
            </span>
            <Separator />
            <span className="flex flex-col space-y-2">
              <span className="flex flex-row">
                <MdMeetingRoom className="mt-0.5 text-2xl mr-1" /> Book a Call
              </span>
              <Link
                href="https://cal.com/susmitadey"
                className="text-neutral-500 text-lg hover:underline hover:underline-offset-2 hover:text-inherit"
              >
                cal.com/susmitadey
              </Link>
            </span>
            <Separator />
            <span className="flex flex-col space-y-2">
              <span className="flex flex-row">
                <MdNetworkPing className="mt-0.5 text-2xl mr-1" /> Need
                Mentorship?
              </span>
              <Link
                href="https://topmate.io/susmita"
                className="text-neutral-500 text-lg hover:underline hover:underline-offset-2 hover:text-inherit"
              >
                topmate.io/susmita
              </Link>
            </span>
            <Separator />
            <span className="flex flex-col space-y-2">
              <span className="flex flex-row">
                <MdWorkspacesFilled className="mt-0.5 text-2xl mr-1" /> Connect
                on Socials
              </span>
              <Link
                href="https://susmitadey.bio.link"
                className="text-neutral-500 text-lg hover:underline hover:underline-offset-2 hover:text-inherit"
              >
                susmitadey.bio.link
              </Link>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
