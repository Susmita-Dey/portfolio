"use client";
import Image from "next/image";
import React from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { ArrowDownIcon, RocketIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import CountUp from "react-countup";
import { fonts } from "@/lib/data";
import { Spotlight } from "./ui/Spotlight";

const HeroSection = () => {
  return (
    <div className="border-2 rounded-md w-full md:mt-auto -mt-4">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="blue" />
      <div className="mb-6 mt-2 md:my-6 flex flex-col lg:flex-row justify-between items-center gap-8 px-4 sm:px-12 py-6">
        {/* image */}
        <div className="relative shrink-0 w-full max-w-[340px] lg:w-[360px] aspect-[4/5] rounded-2xl overflow-hidden border-2 border-black/10 dark:border-white/15 shadow-2xl order-2 lg:order-2 mt-4 lg:mt-0">
          <Image
            src="/Polished Professional Portrait with Green Blazer.png"
            className="object-cover object-top"
            alt="Portrait of Susmita Dey, Full-Stack Developer"
            fill
            sizes="(max-width: 1024px) 340px, 360px"
            priority
          />
        </div>
        {/* my name and little about with CTA */}
        <div className="flex flex-col space-y-4 flex-1 min-w-0 order-1 lg:order-1">
          <Badge className="w-[9.5rem]">💼 Available for work</Badge>
          <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight">
            Hi, I&apos;m{" "}
            <span className="font-signature font-semibold text-primary text-5xl sm:text-7xl lg:text-[5.5rem] tracking-normal">
              Susmita.
            </span>
          </h1>
          <p className="text-lg sm:text-2xl text-neutral-600 dark:text-neutral-400 max-w-2xl text-balance leading-relaxed">
            I engineer scalable,{" "}
            <span className="font-serif italic text-black dark:text-white text-2xl sm:text-3xl">
              pixel-perfect
            </span>{" "}
            digital experiences. <br className="hidden sm:block" /> Full-stack
            developer &amp; Open Source advocate based in{" "}
            <strong className="text-black dark:text-white">India.</strong>
          </p>
          <div className="py-8">
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-8 sm:gap-12">
              <div className="flex flex-col items-center space-y-1">
                <span className="text-4xl md:text-5xl font-black text-black dark:text-white">
                  <CountUp
                    duration={2.5}
                    className="counter"
                    end={5}
                    suffix="+"
                    delay={0.2}
                  />
                </span>
                <span className="text-xs md:text-sm font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest text-center">
                  Internships
                </span>
              </div>
              
              <Separator orientation="vertical" className="hidden sm:block h-12 bg-neutral-200 dark:bg-neutral-800" />
              
              <div className="flex flex-col items-center space-y-1">
                <span className="text-4xl md:text-5xl font-black text-black dark:text-white">
                  <CountUp
                    duration={2.5}
                    className="counter"
                    end={10}
                    suffix="+"
                    delay={0.2}
                  />
                </span>
                <span className="text-xs md:text-sm font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest text-center">
                  Clients Served
                </span>
              </div>
              
              <Separator orientation="vertical" className="hidden sm:block h-12 bg-neutral-200 dark:bg-neutral-800" />
              
              <div className="flex flex-col items-center space-y-1">
                <span className="text-4xl md:text-5xl font-black text-black dark:text-white">
                  <CountUp
                    duration={2.5}
                    className="counter"
                    end={25}
                    suffix="+"
                    delay={0.2}
                  />
                </span>
                <span className="text-xs md:text-sm font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest text-center">
                  Mentored
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto px-8 text-base gap-2">
                Hire Me! <RocketIcon className="text-xl animate-bounce" />
              </Button>
            </Link>
            <Link href="#work" className="w-full sm:w-auto">
              <Button
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto border text-base gap-2 px-8 py-5"
              >
                Check My Work{" "}
                <ArrowDownIcon className="text-xl font-bold animate-bounce" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
