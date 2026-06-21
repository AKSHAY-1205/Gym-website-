import { ArrowUpRight, Dumbbell, Mail } from "lucide-react";

const InstagramIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9v10" />
    <path d="M6 5.5v.01" />
    <path d="M10 19v-5.7" />
    <path d="M10 13.3c0-2.1 1.3-3.3 3.2-3.3 2 0 3.3 1.3 3.3 3.8V19" />
  </svg>
);

const footerLinks = [
  { name: "Training", href: "#training" },
  { name: "Programs", href: "#programs" },
  { name: "Coaches", href: "#coaches" },
  { name: "Membership", href: "#membership" },
  { name: "Contact", href: "#contact" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="ip-classic-footer relative overflow-hidden px-5 py-16 text-[#161616] md:px-10">
      <div className="ip-footer-red-glow" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-[#161616]/10 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#161616] text-white">
                <Dumbbell size={19} strokeWidth={2.3} />
              </span>

              <div className="leading-none">
                <p className="text-lg font-black tracking-[-0.05em] text-[#161616]">
                  IronPulse
                </p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.36em] text-[#D7202D]">
                  Studio
                </p>
              </div>
            </a>

            <h2 className="hero-condensed-title mt-9 max-w-4xl text-[clamp(3.2rem,7vw,7rem)] uppercase leading-[0.88] text-[#161616]">
              Train sharper.
              <span className="block bg-gradient-to-r from-[#FF0000] via-[#D7202D] to-[#941020] bg-clip-text text-transparent">
                Move stronger.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:ml-auto">
            <p className="text-base font-semibold leading-8 text-[#5F5F5A] md:text-lg">
              Premium strength coaching, focused programs and transformation
              systems built for serious progress.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-2xl bg-[#D7202D] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[0.22em] text-white shadow-[0_22px_60px_rgba(215,32,45,0.24)] transition duration-300 hover:-translate-y-1 hover:bg-[#161616]"
            >
              Book Session
              <ArrowUpRight
                size={15}
                className="text-white transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        <div className="grid gap-10 border-b border-[#161616]/10 py-10 md:grid-cols-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#D7202D]">
              Studio
            </p>
            <p className="mt-4 text-sm font-bold leading-7 text-[#5F5F5A]">
              Chennai, India <br />
              Open daily · 5 AM - 10 PM
            </p>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#D7202D]">
              Explore
            </p>

            <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#161616]/50 transition duration-300 hover:text-[#D7202D]"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#D7202D]">
              Contact
            </p>

            <p className="mt-4 text-sm font-bold leading-7 text-[#5F5F5A]">
              hello@ironpulse.fit <br />
              +91 98765 43210
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a href="#contact" className="ip-classic-social">
                <InstagramIcon size={16} />
              </a>
              <a href="#contact" className="ip-classic-social">
                <LinkedinIcon size={16} />
              </a>
              <a href="mailto:hello@ironpulse.fit" className="ip-classic-social">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#161616]/38 md:flex-row md:items-center md:justify-between">
          <p>© {year} IronPulse Studio</p>
          <p>Strength · Conditioning · Transformation</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
