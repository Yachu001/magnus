import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["700"] });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600"] });

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=faces&w=700&h=800&q=80`;

// Temporary stock photos and placeholder details
const TEAM = [
  { role: "Head of Training", photo: unsplash("photo-1560250097-0b93528c311a") },
  { role: "Academic Coordinator", photo: unsplash("photo-1573496359142-b8d87734a5a2") },
  { role: "Smartphone Lab Lead", photo: unsplash("photo-1507003211169-0a1dd7228f2d") },
  { role: "Laptop Lab Lead", photo: unsplash("photo-1580489944761-15a19d654956") },
  { role: "Senior Trainer", photo: unsplash("photo-1500648767791-00dcc994a43e") },
  { role: "Student Counsellor", photo: unsplash("photo-1494790108377-be9c29b29330") },
  { role: "Placement Lead", photo: unsplash("photo-1472099645785-5658abf4ff4e") },
  { role: "Admissions Lead", photo: unsplash("photo-1438761681033-6461ffad8d80") },
].map((member) => ({
  name: "Member Name",
  linkedin: "#",
  x: "#",
  instagram: "#",
  ...member,
}));

const SOCIALS = [
  {
    key: "linkedin",
    label: "LinkedIn",
    icon: <path fill="currentColor" d="M4 9h4v11H4zM6 3.5a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6zM10 9h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3 0 3.5 2 3.5 4.6V20h-4v-5.9c0-1.4 0-2.7-1.5-2.7s-1.6 1.1-1.6 2.6v6H10z" />,
  },
  {
    key: "x",
    label: "X",
    icon: <path fill="currentColor" d="M4 3h5l4 5.7L17.8 3H20l-6 7 7 11h-5l-4.4-6.5L6 21H4l6.6-7.7z" />,
  },
  {
    key: "instagram",
    label: "Instagram",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" strokeLinecap="round" />
      </g>
    ),
  },
] as const;

export default function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className={`${body.className} team bg-white px-4 py-16 text-[#000033] sm:px-10 lg:py-24`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#0077b6]">Our Team</p>
          <h2 id="team-heading" className={`${display.className} mt-2 text-4xl tracking-tight sm:text-5xl`}>
            Meet the people behind <span className="text-[#0077b6]">Magnus</span>
          </h2>
          <div aria-hidden="true" className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#00bfff]" />
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {TEAM.map((member) => (
            <li
              key={member.role}
              className="member group relative aspect-[3/4] overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_50%_30%,#0077b6,#000033_90%)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,119,182,0.4)] lg:aspect-[4/5]"
            >
              {/* Blue-tinted photo, natural colour on hover */}
              <div
                role="img"
                aria-label={`${member.name}, ${member.role}`}
                className="absolute inset-0 bg-cover bg-top mix-blend-luminosity transition duration-700 group-focus-within:mix-blend-normal group-hover:scale-105 group-hover:mix-blend-normal"
                style={{ backgroundImage: `url("${member.photo}")` }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#000033] from-5% via-[#000033]/55 via-30% to-transparent to-60%"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-3 text-white sm:p-4">
                <div>
                  <h3 className={`${display.className} text-base leading-tight sm:text-lg`}>{member.name}</h3>
                  <p className="text-xs text-white/80">{member.role}</p>
                </div>

                <div className="flex gap-1.5">
                  {SOCIALS.map(({ key, label, icon }) => (
                    <a
                      key={key}
                      href={member[key]}
                      aria-label={`${member.name} on ${label}`}
                      className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#0077b6] transition hover:bg-[#00bfff] hover:text-[#000033]"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
                        {icon}
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @supports (animation-timeline: view()) {
          @media (prefers-reduced-motion: no-preference) {
            .team .member {
              animation: teamRise linear both;
              animation-timeline: view();
              animation-range: entry 0% entry 60%;
            }
            @keyframes teamRise { from { opacity: 0; scale: .9; } }
          }
        }
      `}</style>
    </section>
  );
}