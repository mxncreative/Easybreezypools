import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden" id="contact">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-3xl" />

      {/* Ripple rings */}
      {[
        { size: 200, delay: 0 },
        { size: 350, delay: 0.8 },
        { size: 500, delay: 1.6 },
      ].map((r, i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
          style={{ width: r.size, height: r.size }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.1, 0.2] }}
          transition={{ duration: 4, delay: r.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Get Started</p>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready for an{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
              Eazy Breezy
            </span>{" "}
            Pool?
          </h2>
          <p className="text-foreground/70 text-lg mb-10 max-w-lg mx-auto">
            No stress. No hassle. Just clean, clear water.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="relative overflow-hidden bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold text-base px-10 py-7 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 group"
              asChild
            >
              <a href="sms:9287337431?body=Hi! I'd like a free water test and estimate.">
                <span className="relative z-10 flex items-center gap-2">
                  Free Water Test & Estimate
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-primary/30 text-foreground font-medium text-base px-10 py-7 rounded-full hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
              asChild
            >
              <a href="sms:9287337431">
                <Phone className="w-4 h-4 mr-2" />
                Text (928) 733-7431
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}