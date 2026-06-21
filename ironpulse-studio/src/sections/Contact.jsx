import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    label: "Studio",
    value: "Chennai, India",
  },
  {
    icon: Clock,
    label: "Open Hours",
    value: "5 AM - 10 PM",
  },
  {
    icon: Phone,
    label: "Call",
    value: "+91 98765 43210",
  },
  {
    icon: Mail,
    label: "Mail",
    value: "hello@ironpulse.fit",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="ip-contact-section relative overflow-hidden px-5 py-24 text-[#161616] md:px-10 md:py-32"
    >
      <div className="ip-contact-aura" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 flex items-center gap-4">
            <span className="h-[2px] w-14 bg-[#D7202D]" />
            <p className="text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#941020]">
              Start Training
            </p>
          </div>

          <h2 className="hero-condensed-title max-w-4xl text-[clamp(3.5rem,7vw,7.2rem)] uppercase leading-[0.9] text-[#161616]">
            Book your
            <span className="ip-gradient-title block">first session.</span>
          </h2>

          <p className="mt-7 max-w-xl text-base font-semibold leading-8 text-[#5F5F5A] md:text-lg">
            Tell us your goal. We’ll help you choose the right training track
            and schedule your first assessment.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="ip-contact-mini-card">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#161616] text-white">
                  <Icon size={19} strokeWidth={2.3} />
                </span>

                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#D7202D]">
                    {label}
                  </p>
                  <p className="mt-2 text-sm font-bold text-[#161616]">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="ip-contact-form-wrap relative overflow-hidden rounded-[2rem] p-6 md:p-8"
        >
          <form className="relative z-10 grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-3 block text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#941020]">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="ip-contact-input"
                />
              </div>

              <div>
                <label className="mb-3 block text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#941020]">
                  Phone
                </label>
                <input
                  type="text"
                  placeholder="+91"
                  className="ip-contact-input"
                />
              </div>
            </div>

            <div>
              <label className="mb-3 block text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#941020]">
                Goal
              </label>
              <select className="ip-contact-input">
                <option>Strength Build</option>
                <option>Fat Loss</option>
                <option>Body Recomp</option>
                <option>Private Coaching</option>
              </select>
            </div>

            <div>
              <label className="mb-3 block text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#941020]">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Tell us what you want to improve..."
                className="ip-contact-input resize-none"
              />
            </div>

            <button
              type="button"
              className="ip-contact-submit group mt-2 inline-flex items-center justify-center gap-3 rounded-2xl px-7 py-5 text-[12px] font-extrabold uppercase tracking-[0.24em] text-white"
            >
              Send Request
              <ArrowUpRight
                size={16}
                className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </form>
        </motion.div>
      </div>

      
    </section>
  );
};

export default Contact;