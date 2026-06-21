import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹2,499",
    desc: "For beginners building consistency.",
    features: ["3 sessions / week", "Form basics", "Monthly check-in"],
  },
  {
    name: "Performance",
    price: "₹4,999",
    desc: "For serious transformation.",
    features: ["5 sessions / week", "Strength plan", "Progress tracking"],
    featured: true,
  },
  {
    name: "Elite 1:1",
    price: "Custom",
    desc: "Private coaching and accountability.",
    features: ["Personal coach", "Custom program", "Weekly assessment"],
  },
];

const Membership = () => {
  return (
    <section
      id="membership"
      className="ip-membership-section relative overflow-hidden px-5 py-24 text-[#161616] md:px-10 md:py-32"
    >
      <div className="ip-membership-aura" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <div className="mb-7 flex items-center justify-center gap-4">
            <span className="h-[2px] w-14 bg-[#D7202D]" />
            <p className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#941020]">
              Membership
            </p>
            <span className="h-[2px] w-14 bg-[#D7202D]" />
          </div>

          <h2 className="hero-condensed-title mx-auto max-w-4xl text-[clamp(3.5rem,7vw,7.2rem)] uppercase leading-[0.9] text-[#161616]">
            Choose your
            <span className="ip-gradient-title block">training plan.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-base font-semibold leading-8 text-[#5F5F5A] md:text-lg">
            Flexible memberships designed for consistency, progression and a
            premium coaching experience.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`ip-plan-card group relative overflow-hidden rounded-[2rem] p-7 ${
                plan.featured ? "ip-plan-featured" : ""
              }`}
            >
              <div className="relative z-10">
                {plan.featured && (
                  <p className="mb-5 w-fit rounded-full bg-[#D7202D] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.28em] text-white">
                    Most Popular
                  </p>
                )}

                <h3 className="text-3xl font-black uppercase tracking-[-0.06em] text-[#161616] md:text-4xl">
                  {plan.name}
                </h3>

                <p className="mt-4 text-sm font-semibold leading-7 text-[#62655F]">
                  {plan.desc}
                </p>

                <p className="hero-condensed-title mt-8 text-6xl uppercase leading-none text-[#161616]">
                  {plan.price}
                </p>

                <div className="mt-8 grid gap-4">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3 text-sm font-bold text-[#5F5F5A]"
                    >
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#161616] text-white group-hover:bg-[#D7202D]">
                        <Check size={15} />
                      </span>
                      {feature}
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#161616] px-7 py-5 text-[12px] font-extrabold uppercase tracking-[0.22em] text-white transition duration-300 group-hover:bg-[#D7202D]"
                >
                  Join Plan
                  <ArrowUpRight
                    size={16}
                    className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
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

export default Membership;