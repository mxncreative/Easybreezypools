import React from 'react';
import { motion } from 'framer-motion';
import { Waves, FlaskConical, Filter, RefreshCw, Settings } from 'lucide-react';

const services = [
  { icon: Waves, title: "Weekly Pool Cleaning", desc: "Thorough skimming, brushing, and vacuuming every single week." },
  { icon: FlaskConical, title: "Chemical Balancing", desc: "Precise testing and adjustments for perfectly safe, clear water." },
  { icon: Filter, title: "Filter Cleaning", desc: "Regular filter maintenance to keep your system running at peak performance." },
  { icon: RefreshCw, title: "Green to Clean Recovery", desc: "Got a green pool? We'll bring it back to crystal clear, fast." },
  { icon: Settings, title: "Equipment Checks", desc: "Routine inspections to catch issues before they become expensive problems." },
];

export default function Services() {
  return (
    <section className="py-24 relative" id="services">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Our Services</p>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold">
            Everything Your Pool{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
              Needs
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-secondary/30 border border-border/40 p-8 hover:border-primary/30 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              {/* Hover glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}