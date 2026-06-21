import { motion } from "framer-motion";
import { Activity, ArrowUpRight, Dumbbell, Flame } from "lucide-react";

const programs = [
  {
    icon: Dumbbell,
    number: "01",
    title: "Strength Build",
    desc: "Progressive lifting blocks focused on form, control and measurable strength.",
    meta: "Power · Form · Load",
  },
  {
    icon: Activity,
    number: "02",
    title: "Athletic Engine",
    desc: "Conditioning sessions built for speed, stamina and full-body performance.",
    meta: "Speed · Control · Output",
  },
  {
    icon: Flame,
    number: "03",
    title: "Body Recomp",
    desc: "A focused transformation plan combining strength, nutrition and consistency.",
    meta: "Lean · Strong · Defined",
  },
];

const Training = () => {
  return (
    <section
      id="training"
      className="ip-training-section relative overflow-hidden px-5 py-24 text-[#161616] md:px-10 md:py-32"
    >
      <div className="ip-training-aura" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="h-[2px] w-14 bg-[#D7202D]" />
              <p className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#941020]">
                Training Systems
              </p>
            </div>

            <h2 className="hero-condensed-title max-w-4xl text-[clamp(3.4rem,7vw,7rem)] uppercase leading-[0.9] text-[#161616]">
              Built for
              <span className="ip-gradient-title block">real progress.</span>
            </h2>
          </div>

          <p className="max-w-md text-base font-semibold leading-8 text-[#5F5F5A] md:text-lg">
            Three focused tracks designed to make the gym floor feel structured,
            sharp and result-driven.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {programs.map(({ icon: Icon, number, title, desc, meta }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="ip-program-card group relative min-h-[360px] overflow-hidden rounded-[2rem] p-7"
            >
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="mb-10 flex items-center justify-between">
                    <span className="grid h-13 w-13 place-items-center rounded-2xl bg-[#161616] text-white shadow-[0_18px_45px_rgba(22,22,22,0.18)] transition duration-500 group-hover:bg-[#D7202D]">
                      <Icon size={21} strokeWidth={2.3} />
                    </span>

                    <span className="hero-condensed-title text-6xl leading-none text-[#161616]/10 transition duration-500 group-hover:text-[#D7202D]/20">
                      {number}
                    </span>
                  </div>

                  <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.34em] text-[#D7202D]">
                    {meta}
                  </p>

                  <h3 className="text-3xl font-black uppercase tracking-[-0.06em] text-[#161616] md:text-4xl">
                    {title}
                  </h3>

                  <p className="mt-5 max-w-sm text-sm font-semibold leading-7 text-[#62655F]">
                    {desc}
                  </p>
                </div>

                <a
                  href="#programs"
                  className="mt-9 inline-flex w-fit items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#161616] transition duration-300 group-hover:text-[#D7202D]"
                >
                  Explore Track
                  <ArrowUpRight
                    size={15}
                    className="text-[#D7202D] transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Training;