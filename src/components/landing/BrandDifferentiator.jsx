import React from 'react';
import { motion } from 'framer-motion';

const LOGO_URL = "https://media.base44.com/images/public/user_698e4db1c68349fd92991392/65dc22ca5_Untitleddesign.png";

export default function BrandDifferentiator() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Our Promise</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-6">
              Relax.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                We Got This.
              </span>
            </h2>
            <p className="text-foreground/80 text-lg leading-relaxed mb-6">
              With Eazy Breezy Pools, you don't have to think about your pool anymore. We take care of everything—so you can just enjoy it.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From weekly cleaning and chemical balancing to equipment checks and green-to-clean recovery, we handle every detail with care. Your only job? Grab a float and enjoy the water.
            </p>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl blur-2xl scale-90" />
              <div className="relative bg-gradient-to-br from-secondary to-card rounded-3xl p-10 border border-border/40">
                <img
                  src={LOGO_URL}
                  alt="Eazy Breezy Pools mascot"
                  className="w-64 h-auto animate-float-slow drop-shadow-xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}