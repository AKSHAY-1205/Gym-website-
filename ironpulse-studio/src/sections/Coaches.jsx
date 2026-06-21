import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Dumbbell, Flame } from "lucide-react";

const coaches = [
  {
    name: "Arjun Steel",
    role: "Strength Coach",
    focus: "Powerlifting · Form correction",
    icon: Dumbbell,
  },
  {
    name: "Maya Cross",
    role: "Conditioning Coach",
    focus: "HIIT · Athletic performance",
    icon: Flame,
  },
  {
    name: "Rohan Fit",
    role: "Transformation Coach",
    focus: "Body recomp · Accountability",
    icon: BadgeCheck,
  },
];

const Coaches = () => {
  return (
    <section
      id="coaches"
      className="ip-coaches-section relative overflow-hidden px-5 py-24 text-[#161616] md:px-10 md:py-32"
    >
      <div className="ip-coaches-aura" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end"
        >
          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="h-[2px] w-14 bg-[#D7202D]" />
              <p className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#941020]">
                Elite Guidance
              </p>
            </div>

            <h2 className="hero-condensed-title max-w-4xl text-[clamp(3.5rem,7vw,7.2rem)] uppercase leading-[0.9] text-[#161616]">
              Coached by
              <span className="ip-gradient-title block">sharp minds.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base font-semibold leading-8 text-[#5F5F5A] md:text-lg lg:ml-auto">
            Every coach follows one rule: clean movement first, intensity second,
            results always tracked.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {coaches.map(({ name, role, focus, icon: Icon }, index) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="ip-coach-card group relative min-h-[390px] overflow-hidden rounded-[2rem] p-7"
            >
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#161616] text-white transition duration-500 group-hover:bg-[#D7202D]">
                    <Icon size={22} strokeWidth={2.3} />
                  </span>

                  <span className="hero-condensed-title text-6xl leading-none text-[#161616]/10 transition duration-500 group-hover:text-[#D7202D]/20">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-20">
                  <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#D7202D]">
                    {role}
                  </p>

                  <h3 className="text-4xl font-black uppercase tracking-[-0.06em] text-[#161616] md:text-5xl">
                    {name}
                  </h3>

                  <p className="mt-5 text-sm font-semibold leading-7 text-[#62655F]">
                    {focus}
                  </p>

                  <a
                    href="#contact"
                    className="mt-9 inline-flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#161616] transition duration-300 group-hover:text-[#D7202D]"
                  >
                    Book Coach
                    <ArrowUpRight
                      size={15}
                      className="text-[#D7202D] transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coaches;