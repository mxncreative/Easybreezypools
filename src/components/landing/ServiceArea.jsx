import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const areas = [
  "Las Vegas",
  "Henderson",
  "Summerlin",
  "North Las Vegas",
];

export default function ServiceArea({ areaImage }) {
  return (
    <section className="py-24 relative overflow-hidden" id="service-area">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Service Area</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-8">
              Serving the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Las Vegas Valley
              </span>
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {areas.map((area, i) => (
                <motion.div
                  key={area}
                  className="flex items-center gap-3 p-4 rounded-xl bg-secondary/40 border border-border/30"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-medium">{area}</span>
                </motion.div>
              ))}
            </div>

            <p className="text-muted-foreground leading-relaxed text-sm">
              Eazy Breezy Pools provides professional pool service throughout the Las Vegas Valley, including Henderson, Summerlin, and surrounding areas. Our reliable weekly pool maintenance keeps your water clean, balanced, and ready to enjoy. Whether you need routine pool cleaning, chemical balancing, or a full green-to-clean recovery, our expert team is just a text away.
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-2xl scale-95" />
            <img
              src={areaImage}
              alt="Pool service area in Las Vegas Valley"
              className="relative rounded-3xl border border-border/30 shadow-2xl w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}