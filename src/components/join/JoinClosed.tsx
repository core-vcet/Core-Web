import Link from "next/link";
import { CalendarDays, LockKeyhole, FolderKanban } from "lucide-react";
import { Button } from "@/components/ui/button";

export function JoinClosed() {
  return (
    <section className="mx-auto mt-10 max-w-2xl rounded-xl border border-line bg-card p-5 text-center sm:p-8">
      <LockKeyhole className="mx-auto h-10 w-10 text-fg" aria-hidden="true" />
      <h2 className="mt-5 font-display text-3xl text-fg">
        Recruitment is closed right now
      </h2>
      <p className="mt-3 text-base text-fg2">
        You can explore what CoRE is working on and return when applications reopen.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild variant="primary" size="lg" leftIcon={<FolderKanban />}>
          <Link href="/projects">View Projects</Link>
        </Button>
        <Button asChild variant="secondary" size="lg" leftIcon={<CalendarDays />}>
          <Link href="/events">View Events</Link>
        </Button>
      </div>
    </section>
  );
}
