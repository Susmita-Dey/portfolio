import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore selected web, mobile, UI/UX, and software engineering case studies built by Susmita Dey.",
};

const WorkPage = () => {
  return (
    <section className="w-full mx-auto min-h-screen">
      <Projects />
    </section>
  );
};

export default WorkPage;
