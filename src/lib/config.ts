// ─────────────────────────────────────────────────────────────
// Edit everything about your portfolio here.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Qussay",
  fullName: "Qussay Mohammed Alhamwi",
  role: "Qussay Mohammed Alhamwi",
  subtitle: "Studying at Erik Dahlbergsgymnasiet",
  location: "Jönköping, Sweden",
  since: 2021,
  email: "qussayfn@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Discord", href: "#" },
  ],
};

export const about = {
  greeting: "Hey!",
  paragraphs: [
    `I'm Qussay Mohammed Alhamwi — most people just call me Qussay. I'm based in Jönköping, Sweden, where I spend my time building websites and chasing whatever new piece of tech catches my attention.`,
    `I'm mostly self-taught and driven by curiosity — I learn by building, breaking things, and figuring out how they work along the way.`,
    `When I'm not building for the web, you'll find me deep in video games or experimenting with 3D animation, always looking for the next thing to learn and make.`,
    `Most of all, I'm obsessed with AI — I built my own AI aimbot from scratch, and working with AI is exactly where I want to take my future.`,
  ],
};

// Big animated statement that reveals on scroll.
export const statement =
  "I just like making things. Websites, little tools, games, 3D scenes — whatever sounds fun to figure out. No titles, no buzzwords, just curiosity and a lot of trial and error.";

// Things you're into. Section heading is "What I'm Into".
export const services = [
  {
    title: "Web & Code",
    tags: ["Websites", "Frontend", "Learning by building"],
  },
  {
    title: "Video Games",
    tags: ["Playing", "Modding", "Game ideas"],
  },
  {
    title: "3D & Animation",
    tags: ["3D modeling", "Animation", "Rendering"],
  },
  {
    title: "Tech & Tinkering",
    tags: ["New tools", "Experiments", "Figuring stuff out"],
  },
];

export type Project = {
  title: string;
  category: string;
  year: string;
  color: string;
};

// Your own stuff — rename these to your real projects (or leave as placeholders).
export const projects: Project[] = [
  { title: "AI Aimbot", category: "Built from scratch · Computer vision", year: "2025", color: "#d6ff3f" },
  { title: "Liban Anti", category: "Website", year: "2026", color: "#4c7dff" },
  { title: "Liban Deli", category: "3D / Animation", year: "2026", color: "#9b6bff" },
];

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Interests", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
