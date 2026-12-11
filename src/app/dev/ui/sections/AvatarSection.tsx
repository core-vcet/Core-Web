"use client";

import { Avatar } from "@/components/ui/Avatar";

const SAMPLE_PHOTO_URL =
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80";

export function AvatarSection() {
  return (
    <section className="space-y-6" id="avatar">
      <div>
        <h2 className="text-xl font-semibold text-fg">Avatar</h2>
        <p className="mt-1 text-sm text-fg3">
          Circular member avatar in sizes 32, 40, and 64 with initials fallback
          and a 250ms grayscale-to-color hover and focus transition.
        </p>
      </div>

      <div className="space-y-5 rounded-xl border border-line-strong bg-card p-5">
        <div>
          <h3 className="mb-3 text-lg font-medium text-fg">
            With photo (hover or focus to transition to color)
          </h3>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex flex-col items-center gap-1.5">
              <Avatar name="Dhanya Hegde" src={SAMPLE_PHOTO_URL} size={32} />
              <span className="font-mono text-xs text-fg3">32px</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Avatar name="Aarav Kulkarni" src={SAMPLE_PHOTO_URL} size={40} />
              <span className="font-mono text-xs text-fg3">40px</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Avatar name="Ananya Rao" src={SAMPLE_PHOTO_URL} size={64} />
              <span className="font-mono text-xs text-fg3">64px</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-medium text-fg">
            Initials fallback (no photo)
          </h3>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex flex-col items-center gap-1.5">
              <Avatar name="Dhanya H" size={32} />
              <span className="font-mono text-xs text-fg3">32px</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Avatar name="Rohan Shetty" size={40} />
              <span className="font-mono text-xs text-fg3">40px</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Avatar name="Meera Nair" size={64} />
              <span className="font-mono text-xs text-fg3">64px</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AvatarSection;