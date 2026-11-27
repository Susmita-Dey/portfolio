import { fonts } from "@/lib/data";
import Link from "next/link";
import React from "react";
import {
  IoLogoGithub,
  IoLogoInstagram,
  IoLogoLinkedin,
  IoLogoTwitter,
} from "react-icons/io5";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  // a better footer with highlighted social links -> Get from Chandra Prakash Darji
  return (
    <footer className="flex flex-col items-center mt-auto">
      <div className="flex flex-row gap-2 justify-center items-center">
        <Link
          href="mailto:susmitadeybusiness@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Send email to Susmita Dey"
          className="items-start p-1 rounded-md hover:text-primary transition-colors"
        >
          <MdEmail className="text-2xl" />
        </Link>
        <Link
          href="https://linkedin.com/in/susmitacodes"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Susmita Dey on LinkedIn"
          className="items-start p-1 rounded-md hover:text-primary transition-colors"
        >
          <IoLogoLinkedin className="text-xl" />
        </Link>
        <Link
          href="https://github.com/Susmita-Dey/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Susmita Dey on GitHub"
          className="items-start p-1 rounded-md hover:text-primary transition-colors"
        >
          <IoLogoGithub className="text-xl" />
        </Link>
        <Link
          href="https://www.instagram.com/susmitadeyofficial"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Susmita Dey on Instagram"
          className="items-start p-1 rounded-md hover:text-primary transition-colors"
        >
          <IoLogoInstagram className="text-xl" />
        </Link>
        <Link
          href="https://x.com/its_SusmitaDey"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Susmita Dey on X (Twitter)"
          className="items-start p-1 rounded-md hover:text-primary transition-colors"
        >
          <IoLogoTwitter className="text-xl" />
        </Link>
      </div>
      <span className="text-sm text-center text-neutral-600 dark:text-neutral-400 mt-3 mb-5">
        Built with 💖 by{" "}
        <span className="font-signature text-2xl text-primary align-middle mx-1">
          Susmita Dey
        </span>{" "}
        using Next.js &amp; Tailwind
        <br />
        &copy; {new Date().getFullYear()} All rights reserved.
      </span>
    </footer>
  );
};

export default Footer;
