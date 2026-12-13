import { MapPin, Mail } from "lucide-react";

import { SocialLinks } from "@/components/ui/SocialLinks";

export function ContactInfo() {
  return (
    <aside className="order-2 space-y-8 lg:order-1">
      <section>
        <h2 className="text-lg font-semibold text-fg">Email</h2>
        <a
          href="mailto:core.vcet+queriesfromweb@gmail.com"
          className="mt-3 inline-flex min-h-11 items-center gap-3 text-fg2 hover:text-fg"
        >
          <Mail size={18} aria-hidden="true" />
          <span>core.vcet+queriesfromweb@gmail.com</span>
        </a>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-fg">Location</h2>
        <p className="mt-3 flex items-start gap-3 leading-6 text-fg2">
          <MapPin size={18} className="mt-1 shrink-0" aria-hidden="true" />
          <span>VCET, Puttur</span>
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-fg">Connect with us</h2>
        <SocialLinks
          className="mt-2"
          links={[
            { type: "github", url: "https://github.com/core-vcet" },
            { type: "instagram", url: "https://instagram.com/core.vcet" },
            { type: "linkedin", url: "https://linkedin.com/company/core-vcet" },
          ]}
        />
      </section>
    </aside>
  );
}
