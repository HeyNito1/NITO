export const researchIndexPath = "/discover/research-index";

export const categories = [
  "Community & Collaboration",
  "Compute Scaling",
  "Ethics & Safety",
  "Exploration & Games",
  "Generative Models",
  "Language",
  "Learning Paradigms",
  "Multi-agent",
  "Reasonings & Policy",
  "Robotics",
  "Simulated Environments",
  "Software & Engineering",
  "Transformers",
];

export const shortCopy =
  "Blah Blah Blah and also Blah Blah Blah Blah and also Blah Blah Blah Blah and also Blah Blah Blah Blah also Blah Blah Blah Blah.";

export const indexCards = Array.from({ length: 11 }, (_, index) => ({
  id: `research-${index + 1}`,
  image: "cardimage",
  title: "Blah Blah Blah and also Blah",
  description: shortCopy,
  category: categories[index],
}));

export const introduction = "";
export const longCopy = shortCopy;
export const lorem = shortCopy;

export const programNames = [
  "Banda 20",
  "Banda 19",
  "LOL",
  "Research Program 04",
  "Research Program 05",
  "Research Program 06",
  "Research Program 07",
  "Research Program 08",
  "Research Program 09",
  "Research Program 10",
  "Research Program 11",
  "Research Program 12",
  "Research Program 13",
  "Research Program 14",
  "Research Program 15",
  "Research Program 16",
];