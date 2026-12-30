// Keep six positions. Add views to a reserved position to turn it into a project.
// Each view pairs an actual screenshot in public/work with its own destination.
export interface ProjectSlot {
  title: string;
  views: { name: string; image: string; href: string }[];
}

export const PROJECT_SLOTS: ProjectSlot[] = [
  {
    title: "Solstice Villa",
    views: [{ name: "Walkthrough", image: "solstice.webp", href: "https://solstice-villa-walkthrough.vercel.app/" }],
  },
  {
    title: "Sarkar",
    views: [{ name: "Website", image: "sarkar.webp", href: "https://sarkar-ivory.vercel.app/" }],
  },
  {
    title: "Rouge",
    views: [
      { name: "Menu", image: "menu.webp", href: "https://luxury-restaurant-template-peach.vercel.app/menu" },
      { name: "Gallery", image: "gallery.webp", href: "https://luxury-restaurant-template-peach.vercel.app/gallery" },
    ],
  },
  {
    title: "Virat Kohli",
    views: [{ name: "Website", image: "virat.webp", href: "https://virat-kohli-portfolio-two.vercel.app/" }],
  },
  { title: "Project placeholder 05", views: [] },
  { title: "Project placeholder 06", views: [] },
];
