import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Dumbbell, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Training", href: "#training" },
  { name: "Programs", href: "#programs" },
  { name: "Coaches", href: "#coaches" },
  { name: "Membership", href: "#membership" },
  { name: "Contact", href: "#contact" },
];

const getSectionId = (href) => href.replace("#", "");

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const scrollToSection = (href) => {
    const section = document.getElementById(getSectionId(href));

    if (!section) {
      return;
    }

    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", href);
      return;
    }

    const contentOffset = window.innerWidth < 768 ? 92 : 96;
    const sectionPaddingTop =
      parseFloat(window.getComputedStyle(section).paddingTop) || 0;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const top = sectionTop + sectionPaddingTop - contentOffset;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: Math.max(top, 0),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    window.history.pushState(null, "", href);
  };

  const handleNavClick = (event, link) => {
    event.preventDefault();
    setActive(link.name);
    setOpen(false);

    window.requestAnimationFrame(() => scrollToSection(link.href));
  };

  useEffect(() => {
    const handleScroll = () => {
      let current = "Home";

      navLinks.forEach((link) => {
        const section = document.getElementById(getSectionId(link.href));

        if (section && window.scrollY >= section.offsetTop - 170) {
          current = link.name;
        }
      });

      setActive(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full px-5 py-5 md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, navLinks[0])}
            className="nav-luxe-brand group flex items-center gap-3 rounded-2xl px-3 py-2 transition duration-300 hover:-translate-y-0.5"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#080808] text-white transition duration-300 group-hover:bg-[#D7202D]">
              <Dumbbell size={18} strokeWidth={2.2} />
            </span>

            <div className="leading-none">
              <p className="text-[15px] font-extrabold tracking-[-0.05em] text-[#080808]">
                IronPulse
              </p>
              <p className="mt-1 text-[9px] font-extrabold uppercase tracking-[0.36em] text-[#D7202D]">
                Studio
              </p>
            </div>
          </a>

          <a
            href="#contact"
            onClick={(event) =>
              handleNavClick(event, { name: "Contact", href: "#contact" })
            }
            className="nav-luxe-cta hidden rounded-2xl px-6 py-4 text-[11px] font-extrabold uppercase tracking-[0.24em] text-white transition duration-300 hover:-translate-y-0.5 md:inline-flex"
          >
            <span className="relative z-10">Book Session</span>
          </a>
        </div>
      </header>

      <div className="fixed left-1/2 top-5 z-[60] w-[calc(100%-42px)] max-w-[540px] -translate-x-1/2">
        <motion.div
          layout
          className="nav-luxe-shell overflow-hidden rounded-2xl text-white"
        >
          <div className="relative z-10 flex h-14 items-center justify-between px-4">
            <div className="flex items-center gap-4">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-white text-[#080808]">
                <span className="h-3 w-3 rounded-sm bg-[#D7202D] shadow-[0_0_22px_rgba(215,32,45,0.75)]" />
              </span>

              <span className="text-[10px] font-extrabold uppercase tracking-[0.34em] text-white/72">
                {active === "Home" ? "Looking Sharp Today" : active}
              </span>
            </div>

            <button
              onClick={() => setOpen(!open)}
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-white transition hover:border-[#D7202D]/50 hover:bg-[#D7202D]"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.34, ease: "easeInOut" }}
                className="relative z-10 border-t border-white/10"
              >
                <div className="grid">
                  {navLinks.map((link, index) => {
                    const isActive = active === link.name;

                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={(event) => handleNavClick(event, link)}
                        className={`nav-luxe-row group flex items-center justify-between border-b border-white/10 px-5 py-5 text-sm font-extrabold tracking-[-0.03em] transition duration-300 ${
                          isActive ? "text-white" : "text-white/72"
                        }`}
                      >
                        <span className="flex items-center gap-4">
                          <span
                            className={`text-[10px] font-extrabold ${
                              isActive ? "text-white" : "text-[#D7202D]"
                            }`}
                          >
                            0{index + 1}
                          </span>
                          {link.name}
                        </span>

                        <ArrowUpRight
                          size={16}
                          className="text-[#D7202D] transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>
                    );
                  })}
                </div>

                <div className="grid gap-3 p-4 sm:grid-cols-2">
                  <a
                    href="#contact"
                    onClick={(event) =>
                      handleNavClick(event, {
                        name: "Contact",
                        href: "#contact",
                      })
                    }
                    className="nav-luxe-cta rounded-xl px-5 py-4 text-center text-[11px] font-extrabold uppercase tracking-[0.24em] text-white"
                  >
                    <span className="relative z-10">Book Session</span>
                  </a>

                  <a
                    href="#programs"
                    onClick={(event) =>
                      handleNavClick(event, {
                        name: "Programs",
                        href: "#programs",
                      })
                    }
                    className="rounded-xl bg-white px-5 py-4 text-center text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#080808] transition hover:bg-[#E8E8E2]"
                  >
                    View Programs
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
};

export default Navbar;
