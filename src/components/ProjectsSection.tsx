import React from "react";
import { ProjectsCard } from "@/lib/types";
import { getProjectsData } from "@/lib/sanity";
import ProjectGallery from "./ProjectGallery";
import Link from "next/link";
import MagicButton from "./MagicButton";
import { FaLocationArrow } from "react-icons/fa6";

const ProjectsSection = async () => {
  const featuredProjects: ProjectsCard[] = await getProjectsData(4);

  return (
    <section id="work" className="w-full flex flex-col items-center pt-10">
      <ProjectGallery projects={featuredProjects} variant="awwwards" />

      <div className="mb-16 relative z-20">
        <Link href="/work">
          <MagicButton
            title="View All Case Studies"
            icon={<FaLocationArrow />}
            position="right"
            otherClasses="bg-neutral-900 hover:bg-neutral-800 dark:bg-black dark:hover:bg-neutral-900 transition-colors"
          />
        </Link>
      </div>
    </section>
  );
};

export default ProjectsSection;
