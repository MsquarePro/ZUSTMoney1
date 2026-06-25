"use client";

interface Bank {
  name: string;
  logo?: string;       // path to SVG in /banks/
  abbr?: string;       // fallback initials
  color?: string;
  bg?: string;
}

const row1: Bank[] = [
  { name: "HDFC Bank",           logo: "/banks/hdfc.svg" },
  { name: "ICICI Bank",          logo: "/banks/icici.svg" },
  { name: "State Bank of India", logo: "/banks/sbi.svg" },
  { name: "Axis Bank",           logo: "/banks/axis.svg" },
  { name: "Kotak Mahindra",      logo: "/banks/kotak.svg" },
  { name: "Punjab National",     logo: "/banks/pnb.svg" },
  { name: "Bank of Baroda",      logo: "/banks/bob.svg" },
];

const row2: Bank[] = [
  { name: "Tata Capital",    logo: "/banks/tatacapital.png" },
  { name: "Bajaj Finserv",   logo: "/banks/bajaj-finserv.webp" },
  { name: "Aditya Birla",    logo: "/banks/adityabirla.png" },
  { name: "IDFC First Bank", logo: "/banks/idfc.svg" },
  { name: "Yes Bank",        logo: "/banks/yesbank.svg" },
  { name: "IndusInd Bank",   logo: "/banks/indusind.svg" },
  { name: "L&T Finance",     logo: "/banks/lt-finance.jpeg" },
];

function LogoCard({ bank }: { bank: Bank }) {
  return (
    <div className="flex items-center gap-3 bg-white/08 border border-white/10 rounded-2xl px-5 py-3 mx-3 whitespace-nowrap hover:border-white/20 hover:bg-white/12 transition-all duration-200 shrink-0">
      {bank.logo ? (
        <img
          src={bank.logo}
          alt={bank.name}
          className="h-8 w-auto object-contain"
          style={{ maxWidth: 80 }}
        />
      ) : (
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs"
          style={{ background: bank.bg, color: bank.color }}
        >
          {bank.abbr}
        </div>
      )}
      <span className="text-sm font-medium text-slate-200">{bank.name}</span>
    </div>
  );
}

function MarqueeRow({ items, direction }: { items: Bank[]; direction: "left" | "right" }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden marquee-fade">
      <div className={direction === "left" ? "flex animate-marquee-left" : "flex animate-marquee-right"}>
        {doubled.map((bank, i) => (
          <LogoCard key={`${bank.name}-${i}`} bank={bank} />
        ))}
      </div>
    </div>
  );
}

export default function LenderLogoStrip() {
  return (
    <section className="py-16 bg-[#0D1B35] border-y border-white/08">
      <div className="max-w-6xl mx-auto px-6 mb-10 text-center">
        <h2 className="text-xl font-sora font-semibold text-white">
          Trusted by India&apos;s Top Lenders
        </h2>
        <p className="text-slate-400 text-sm mt-2">310+ banking & NBFC partners nationwide</p>
      </div>

      <div className="flex flex-col gap-4">
        <MarqueeRow items={row1} direction="left" />
        <MarqueeRow items={row2} direction="right" />
      </div>
    </section>
  );
}
