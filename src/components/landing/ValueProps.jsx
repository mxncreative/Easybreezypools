import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CalendarCheck, Droplets, SmilePlus } from 'lucide-react';

const props = [
  {
    icon: Sparkles,
    title: "We Handle Everything",
    desc: "From skimming to chemicals, we take care of every detail so you don't have to lift a finger.",
  },
  {
    icon: CalendarCheck,
    title: "Consistent Weekly Service",
    desc: "Same day, same crew, every week. Dependable pool care you can count on, rain or shine.",
  },
  {
    icon: Droplets,
    title: "Balanced, Crystal Clear Water",
    desc: "Precise chemical balancing keeps your pool sparkling, safe, and swim-ready all year round.",
  },
  {
    icon: SmilePlus,
    title: "No Stress. No Guesswork.",
    desc: "We monitor everything so you can stop worrying and start enjoying your backyard oasis.",
  },
];

export default function ValueProps() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Why Us</p>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold">
            Why Homeowners Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
              Eazy Breezy
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {props.map((item, i) => (
            <motion.div
              key={item.title}
              className="group relative p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}