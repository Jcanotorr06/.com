export const profile = {
  name: "Joseph Cano",
  role: "Software Engineer",
  description:
    "I’m a full-stack developer based in Panama City. I build web apps and tools for developers.",
  email: "josephct06@gmail.com",
  github: "https://github.com/Jcanotorr06",
  linkedin: "https://www.linkedin.com/in/josephcano/",
};

export const experience = [
  {
    name: "Control Risks",
    context: "Panama City",
    description: "Software engineering at a global risk consultancy.",
    href: "https://www.controlrisks.com/",
  },
  {
    name: "PagueloFacil",
    context: "Payments",
    description:
      "Web development for a merchant portal that helps businesses manage online payments.",
    href: "https://www.paguelofacil.com/",
  },
];

export const projects = [
  {
    name: "Dev Toolbox",
    description: "Utilities for formatting code and converting data.",
    href: "https://toolbox.josephcano.com/",
  },
  {
    name: "Panama Pension Calculator",
    description:
      "A calculator that helps you understand how Panama’s pension rules apply to you.",
    href: "https://pension.josephcano.com/",
  },
  {
    name: "GitMe",
    description: "A GitHub profile viewer with charts for public activity.",
    href: `${profile.github}/gitme`,
  },
  {
    name: "Ruth Cano’s Portfolio",
    description: "A portfolio showcasing photography, design, and video.",
    href: "https://ruthcano.vercel.app/",
  },
  {
    name: "Azure DevOps Release Env",
    description: "A CLI for exporting release variables to .env or JSON.",
    href: `${profile.github}/azdo-release-env`,
  },
];
