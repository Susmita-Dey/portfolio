import type { Metadata } from "next";
import Link from "next/link";
import { fonts } from "@/lib/data";
import { WobbleCardDemo } from "@/components/WobbleCardDemo";
import Grid from "@/components/bento/Grid";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web Development, Mobile App Development, UI/UX Design, Software Engineering, and Agentic AI Solutions by Susmita Dey.",
};

const ServicesPage = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col justify-center items-center pt-32 pb-20">
      <div className="flex flex-col justify-center items-center mb-10 w-full">
        <h1 className="text-center font-bold md:text-5xl text-3xl mb-10">
          Assisting You With{" "}
          <span className="text-primary font-serif italic font-semibold">
            My Services
          </span>
        </h1>
        <WobbleCardDemo />
      </div>
      <Grid />
      <div className="mt-16 w-full rounded-3xl border border-black/10 dark:border-white/10 bg-neutral-100/60 dark:bg-neutral-900/50 p-8 md:p-12 text-center flex flex-col items-center gap-5">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
          Have a project in mind?
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-xl text-base md:text-lg">
          Whether you need an MVP sprint, a production web or mobile app, or an
          autonomous Agentic AI workflow, let&apos;s scope it out together.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <Link href="/contact">
            <Button size="lg" className="px-8 rounded-full font-semibold">
              Start a Project
            </Button>
          </Link>
          <a
            href="https://cal.com/susmitadey"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              variant="outline"
              className="px-8 rounded-full font-semibold"
            >
              Book a 15-min Discovery Call
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
