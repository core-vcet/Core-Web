import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the CoRE community at VCET, Puttur.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <div className="border-b border-div pb-4 md:flex md:items-end md:justify-between md:gap-8">
        <h1 className="min-w-0 break-words">
          <span className="block font-sans text-3xl leading-none text-fg sm:text-5xl lg:text-6xl">
            CONTACT
          </span>
          <span className="text-outline mt-2 block text-3xl leading-tight sm:text-5xl lg:text-6xl">
            CoRE
          </span>
        </h1>
        <p className="mt-4 max-w-md text-sm text-fg2 md:mt-0 md:text-right">
          Have a question, collaboration idea, or want to learn more? Send us a message.
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  );
}
