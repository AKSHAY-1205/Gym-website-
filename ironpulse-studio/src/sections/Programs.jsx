import { motion } from "framer-motion";
import { ArrowUpRight, Dumbbell, Flame, Gauge, ShieldCheck } from "lucide-react";

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Foundation",
    tag: "Beginner to Intermediate",
    desc: "Build clean lifting mechanics, core strength and weekly progression without overtraining.",
    timeline: "8 weeks",
  },
  {
    icon: Flame,
    title: "Lean Performance",
    tag: "Fat loss + conditioning",
    desc: "High-output sessions designed to improve stamina, burn calories and keep muscle strong.",
    timeline: "10 weeks",
  },
  {
    icon: Gauge,
    title: "Athlete Mode",
    tag: "Advanced training",
    desc: "Power, speed, explosive movement and conditioning for people who want to train harder.",
    timeline: "12 weeks",
  },
  {
    icon: ShieldCheck,
    title: "Private Coaching",
    tag: "1:1 assessment",
    desc: "Personalized programming, form correction and accountability with weekly progress tracking.",
    timeline: "Custom",
  },
];

const Programs = () => {
  return (
    <section
      id="programs"
      className="ip-programs-section relative overflow-hidden px-5 py-24 text-[#161616] md:px-10 md:py-32"
    >
      <div className="ip-programs-glow" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"
        >
          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="h-[2px] w-14 bg-[#D7202D]" />
              <p className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#941020]">
                Program Menu
              </p>
            </div>

            <h2 className="hero-condensed-title max-w-4xl text-[clamp(3.4rem,7vw,7rem)] uppercase leading-[0.9] text-[#161616]">
              Choose your
              <span className="ip-gradient-title block">training mode.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base font-semibold leading-8 text-[#5F5F5A] md:text-lg lg:ml-auto">
            Every program is built with a clear path: assessment, movement
            quality, intensity, recovery and measurable progress.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5">
          {programs.map(({ icon: Icon, title, tag, desc, timeline }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="ip-program-row group relative overflow-hidden rounded-[2rem] border border-[#161616]/10 p-5 md:p-7"
            >
              <div className="relative z-10 grid gap-6 md:grid-cols-[0.18fr_0.82fr] md:items-center lg:grid-cols-[0.14fr_0.5fr_0.22fr_0.14fr]">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#161616] text-white shadow-[0_18px_45px_rgba(22,22,22,0.18)] transition duration-500 group-hover:bg-[#D7202D]">
                    <Icon size={22} strokeWidth={2.3} />
                  </span>

                  <span className="hero-condensed-title text-5xl leading-none text-[#161616]/10 md:hidden">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.32em] text-[#D7202D]">
                    {tag}
                  </p>
                  <h3 className="text-3xl font-black uppercase tracking-[-0.06em] text-[#161616] md:text-4xl">
                    {title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm font-semibold leading-7 text-[#62655F]">
                    {desc}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#941020]">
                    Timeline
                  </p>
                  <p className="mt-2 text-2xl font-black tracking-[-0.05em] text-[#161616]">
                    {timeline}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex w-fit items-center gap-3 rounded-full border border-[#161616]/10 bg-white/60 px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#161616] backdrop-blur-xl transition duration-300 group-hover:border-[#D7202D]/35 group-hover:bg-[#D7202D] group-hover:text-white"
                >
                  Start
                  <ArrowUpRight
                    size={15}
                    className="text-[#D7202D] transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                  />
                </a>
              </div>

              <span className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 font-display text-[7rem] uppercase leading-none text-[#161616]/[0.035] transition duration-500 group-hover:text-[#D7202D]/10 lg:block">
                0{index + 1}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;