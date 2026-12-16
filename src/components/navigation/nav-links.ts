export interface NavLink {
  label: string;
  href: string;
  hidden?: boolean;
}

export const navLinks: NavLink[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Events",
    href: "/events",
  },
  {
    label: "People",
    href: "/people",
  },
  {
    label: "Achievements",
    href: "/achievements",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
];
