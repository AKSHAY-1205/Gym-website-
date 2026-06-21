import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Hero = () => {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const visualY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="ip-luxe-hero relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 text-[#161616] md:px-10 md:pb-24 md:pt-36"
    >
      <div className="ip-aurora" />

      <div className="absolute right-[-18rem] top-[-14rem] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(255,0,0,0.24),transparent_65%)] blur-3xl" />
      <div className="absolute bottom-[-20rem] left-[-18rem] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(22,22,22,0.12),transparent_65%)] blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div style={{ y: textY }} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="ip-hero-tag mb-8 flex items-center gap-4"
          >
            <span className="h-[2px] w-14 bg-[#D7202D]" />
            <p className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#941020]">
              Train. Transform. Thrive.
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="hero-condensed-title max-w-4xl text-[clamp(3.6rem,8.2vw,7.6rem)] uppercase text-[#161616]"
          >
            Stronger
            <span className="ip-gradient-title block">Every Day.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="mt-8 max-w-md text-base font-semibold leading-8 text-[#5F5F5A] md:text-lg"
          >
            Premium strength coaching for focused movement and lasting results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#contact"
              className="ip-premium-button ip-hover-lift group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#FF0000] via-[#D7202D] to-[#B80000] px-7 py-5 text-[12px] font-extrabold uppercase tracking-[0.22em] text-white transition duration-300"
            >
              <span className="relative z-10">Book Session</span>
              <ArrowUpRight
                size={16}
                className="relative z-10 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#programs"
              className="ip-glass-button ip-hover-lift group inline-flex items-center justify-center gap-3 rounded-2xl border border-[#161616]/10 px-7 py-5 text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#161616] transition duration-300 hover:border-[#D7202D]/35 hover:bg-white"
            >
              Explore
              <ArrowUpRight
                size={16}
                className="text-[#D7202D] transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="ip-bottom-pulse mt-12 h-[2px] w-full max-w-lg bg-[#D7202D]/16"
          />
        </motion.div>

        <motion.div
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.96, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative hidden min-h-[620px] items-center justify-center lg:flex"
        >
          <div className="ip-right-aura" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 flex h-[520px] w-[520px] items-center justify-center"
          >
            <div className="ip-live-line" />

            <div className="ip-energy-core h-[390px] w-[390px] rounded-full">
              <div className="ip-orbit-one" />
              <div className="ip-orbit-two" />
              <div className="ip-orbit-three" />

              <div className="absolute inset-0 flex items-center justify-center">
                <p className="hero-condensed-title text-[7rem] uppercase leading-none text-white/10">
                  IP
                </p>
              </div>

              <motion.div
                animate={{ scale: [1, 1.28, 1], opacity: [1, 0.65, 1] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF0000] shadow-[0_0_48px_rgba(255,0,0,0.95)]"
              />
            </div>
          </motion.div>

          <div className="ip-vertical-performance">
            <span>Performance Driven</span>
          </div>

          <div className="ip-bottom-pulse absolute bottom-24 left-[-2rem] h-[2px] w-[72%] bg-[#D7202D]/16" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;