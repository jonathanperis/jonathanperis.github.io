import { AVAILABILITY, EXPERIENCES, EXPLORING_LANGUAGES, PROFILE, SKILLS, SKILL_GROUPS, TOTAL_NET_YEARS, YEARS_OF_EXPERIENCE } from "./data";
import { LINES, MAP_LINES, TERMINUS, type LineId } from "./metro";
import type { CommandTable } from "./terminal";

const GIT_LOG_LIMIT = 5;

const NEOFETCH = [
  "",
  "   ██╗██████╗     jonathan@workstation",
  "   ██║██╔══██╗    runtime:   Astro 7 / static HTML",
  "   ██║██████╔╝    shell:     TypeScript 6.x",
  `██ ██║██╔═══╝     uptime:    ${TOTAL_NET_YEARS} years in production code (${YEARS_OF_EXPERIENCE} yrs Sr/Principal)`,
  `╚███╔╝██║         region:    ${PROFILE.address.country}, remote-first`,
  " ╚══╝ ╚═╝         focus:     backend systems, delivery, reliability",
  "",
];

/** Static command output, rendered at build time so the client never ships profile data. */
export function buildCommandTable(): CommandTable {
  const earlierRoles = EXPERIENCES.length - GIT_LOG_LIMIT;
  const labelWidth = Math.max(...SKILL_GROUPS.map((group) => group.label.length)) + 2;
  const mapLineSet = new Set<LineId>(MAP_LINES);
  const lineStatus = [
    "",
    `  SP METRÔ · LINE STATUS · TERMINUS: ${TERMINUS.short.toUpperCase()}`,
    "  ----------------------------------------------------------------",
    ...Object.values(LINES).map((line) => {
      const scope = mapLineSet.has(line.id) ? "MAP  " : "GUIDE";
      return `  [${line.id}] ${line.name.padEnd(14)} ${scope}  GOOD SERVICE   ${line.kind}`;
    }),
    "",
  ];

  return {
    help: [
      "",
      "  help · about · stack · lines · status · contact · neofetch",
      "  ls · cat availability.txt · git log · whoami · pwd · date",
      "  echo <text> · sudo hire me · clear · exit",
      "",
    ],
    lines: lineStatus,
    status: lineStatus,
    whoami: ["jonathan.peris", PROFILE.title.toLowerCase(), "backend architecture and reliable delivery"],
    neofetch: NEOFETCH,
    pwd: ["/home/jonathan/portfolio"],
    ls: ["availability.txt  architecture/  experience.log  projects/  resume.pdf"],
    "cat availability.txt": [AVAILABILITY.full],
    about: ["", `  ${PROFILE.name}`, `  ${PROFILE.headline}`, `  ${TOTAL_NET_YEARS} years · C# and .NET (${YEARS_OF_EXPERIENCE} yrs Sr/Principal .NET & Azure)`, `  Systems & personal projects: ${EXPLORING_LANGUAGES.join(", ")}`, `  Remote from ${PROFILE.address.country}`, ""],
    stack: [
      "",
      ...SKILL_GROUPS.flatMap(({ key, label }) => {
        const row = `  ${label.padEnd(labelWidth)}${SKILLS[key].join(", ")}`;
        return key === "languages"
          ? [row, `  ${"exploring".padEnd(labelWidth)}${EXPLORING_LANGUAGES.join(", ")}`]
          : [row];
      }),
      "",
    ],
    contact: ["", `  GitHub     ${PROFILE.github}`, `  LinkedIn   ${PROFILE.linkedin}`, `  Email      ${PROFILE.email}`, ""],
    "git log": [
      "",
      ...EXPERIENCES.slice(0, GIT_LOG_LIMIT).map((e, i) => `  ${String(i).padStart(2, "0")} ${e.period.split(" — ")[0].padEnd(9)} ${e.title} @ ${e.company}`),
      ...(earlierRoles > 0 ? [`  ... +${earlierRoles} earlier commits`] : []),
      "",
    ],
    "sudo hire me": ["", "  [sudo] password for recruiter: ********", "  access granted", `  route opened: ${PROFILE.linkedin}`, ""],
  };
}
