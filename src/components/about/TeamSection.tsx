import { ExternalLink } from "lucide-react";

interface TeamMember {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

const team: TeamMember[] = [
  {
    initials: "AK",
    name: "Arjun Kapoor",
    role: "Co-Founder & CEO",
    bio: "Ex-Goldman Sachs. IIT Delhi. 12 years in financial services.",
  },
  {
    initials: "PS",
    name: "Priya Sharma",
    role: "Co-Founder & CTO",
    bio: "Ex-Flipkart engineering. IIT Bombay. Built systems at scale.",
  },
  {
    initials: "RV",
    name: "Rahul Verma",
    role: "Chief Business Officer",
    bio: "Former VP at BankBazaar. 15 years in FinTech lending.",
  },
  {
    initials: "NM",
    name: "Neha Mehta",
    role: "Head of Product",
    bio: "Ex-Paytm Money. INSEAD MBA. Obsessed with UX.",
  },
  {
    initials: "SK",
    name: "Sandeep Kumar",
    role: "Head of Risk & Compliance",
    bio: "Former RBI officer. 18 years in banking regulation.",
  },
  {
    initials: "DT",
    name: "Divya Tiwari",
    role: "Head of Marketing",
    bio: "Ex-Groww. Built brands that reached 10M+ users.",
  },
];

export default function TeamSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-sora text-slate-800 mb-4">
            The Team Behind Zust Money
          </h2>
          <p className="text-slate-500 text-lg">
            Builders, bankers, and technologists — united by one goal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl border border-slate-100 p-6 text-center hover:shadow-md transition-shadow"
            >
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#145693] to-[#0c3966] flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold font-sora text-xl">{member.initials}</span>
              </div>

              <p className="font-semibold text-slate-800 text-base">{member.name}</p>
              <p className="text-sm text-[#145693] font-medium mt-0.5">{member.role}</p>
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{member.bio}</p>

              <a
                href="#"
                className="inline-flex items-center gap-1.5 mt-4 text-xs text-slate-400 hover:text-[#145693] transition-colors"
                aria-label={`${member.name} LinkedIn`}
              >
                LinkedIn <ExternalLink size={11} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
