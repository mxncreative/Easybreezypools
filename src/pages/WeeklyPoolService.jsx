import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, CheckCircle2, Waves, Shield, Zap, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import StickyMobileCTA from '@/components/landing/StickyMobileCTA';

const LOGO_URL = "https://media.base44.com/images/public/69ce9b45350d7129656d1580/02ad76be2_Untitleddesign.png";

const included = [
  { label: "Skimming debris from surface", desc: "Leaves, bugs, and debris removed from the water surface. We use skimmers to track every visit — you'll receive a time-stamped email when we arrive and when we're finished." },
  { label: "Brushing walls and steps", desc: "Walls, steps, and corners scrubbed to prevent algae buildup." },
  { label: "Vacuuming pool as needed", desc: "Bottom of the pool vacuumed to keep it spotless." },
  { label: "Emptying skimmer and pump baskets", desc: "Baskets cleared so your system flows freely." },
  { label: "Checking and balancing chemicals", desc: "pH, chlorine, and alkalinity tested and adjusted every visit." },
  { label: "Inspecting pool equipment", desc: "Pump, filter, and components checked for any issues." },
  { label: "Ensuring proper water circulation", desc: "Water flow verified so every corner of your pool stays clean." },
];

const whyMatters = [
  "Prevent algae buildup before it starts",
  "Protect your equipment from wear and damage",
  "Maintain safe chemical levels for your family",
  "Save time, money, and stress every week",
];

const difference = [
  "Reliable weekly service — same day, every week",
  "Clear communication — we let you know we were there",
  "No guesswork — we handle the chemistry",
  "No stress — just enjoy your pool",
];

function WaveDivider({ flip = false }) {
  return (
    <div className={`w-full overflow-hidden ${flip ? 'rotate-180' : ''}`}>
      <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
        <path
          d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,15 1440,30 L1440,60 L0,60 Z"
          fill="hsl(220 25% 6% / 0.5)"
        />
      </svg>
    </div>
  );
}

function CTAButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button
        size="lg"
        className="relative overflow-hidden bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold text-base px-8 py-6 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 group"
        asChild
      >
        <a href="sms:9287337431?body=Hi! I'd like a free water test and estimate.">
          <span className="flex items-center gap-2">
            Free Water Test & Estimate
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </a>
      </Button>
      <Button
        size="lg"
        variant="outline"
        className="border-primary/30 text-foreground font-medium text-base px-8 py-6 rounded-full hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
        asChild
      >
        <a href="sms:9287337431">
          <Phone className="w-4 h-4 mr-2" />
          Text (928) 733-7431
        </a>
      </Button>
    </div>
  );
}

export default function WeeklyPoolService() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
      <Navbar />

      {/* SECTION 1: HERO */}
      <section className="relative min-h-[70vh] flex items-center pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl" />

        {/* Subtle ripple rings */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/8"
            style={{ width: 250 + i * 180, height: 250 + i * 180 }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.07, 0.15] }}
            transition={{ duration: 5, delay: i * 1, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <img src={LOGO_URL} alt="Eazy Breezy Pools" className="w-40 sm:w-48 h-auto mx-auto mb-8 drop-shadow-2xl" />
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">Weekly Pool Service</p>
            <h1 className="font-heading text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Weekly Pool Service{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Made Eazy
              </span>
            </h1>
            <p className="text-foreground/75 text-lg sm:text-xl font-light leading-relaxed mb-10 max-w-2xl mx-auto">
              We take care of everything so your pool stays clean, balanced, and ready to enjoy—every single week.
            </p>
            <CTAButtons />
          </motion.div>
        </div>
      </section>

      <WaveDivider />

      {/* SECTION 2: WHAT'S INCLUDED */}
      <section className="py-24 relative">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Every Visit</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold">
              What's Included in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Weekly Pool Service
              </span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {included.map((item, i) => (
              <motion.div
                key={item.label}
                className="flex gap-4 p-6 rounded-2xl bg-card/50 border border-border/40 hover:border-primary/25 transition-all duration-300"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground mb-1">{item.label}</p>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider flip />

      {/* SECTION 3: WHY IT MATTERS */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Why It Matters</p>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-6">
                Why Weekly Pool Service{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                  Matters
                </span>
              </h2>
              <p className="text-foreground/75 leading-relaxed mb-8">
                Regular pool maintenance prevents costly repairs, keeps your water safe, and ensures your pool always looks its best. Weekly service is the most effective way to protect your investment and enjoy your pool worry-free.
              </p>
              <div className="space-y-3">
                {whyMatters.map((item, i) => (
                  <motion.div
                    key={item}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative p-10 rounded-3xl bg-gradient-to-br from-secondary to-card border border-border/40">
                <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-xl" />
                <Waves className="w-40 h-40 text-primary/20 relative z-10 mx-auto" />
                <p className="text-center text-muted-foreground text-sm mt-4 relative z-10 max-w-xs">
                  A clean, balanced pool is a safe pool—for your family and your equipment.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* SECTION 4: EAZY BREEZY DIFFERENCE */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Our Commitment</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              The{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Eazy Breezy
              </span>{" "}
              Difference
            </h2>
            <p className="text-foreground/70 text-lg max-w-xl mx-auto">
              We don't just clean your pool—we make pool ownership effortless.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {difference.map((item, i) => (
              <motion.div
                key={item}
                className="p-6 rounded-2xl bg-card/50 border border-border/40 hover:border-primary/25 text-center transition-all duration-300"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  {[<Zap key="z" />, <Shield key="s" />, <CheckCircle2 key="c" />, <Waves key="w" />][i] &&
                    React.cloneElement(
                      [<Zap key="z" />, <Shield key="s" />, <CheckCircle2 key="c" />, <Waves key="w" />][i],
                      { className: "w-5 h-5 text-primary" }
                    )
                  }
                </div>
                <p className="text-foreground/85 text-sm font-medium leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider flip />

      {/* SECTION 5: SERVICE AREAS */}
      <section className="py-24 relative" id="service-areas">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Where We Serve</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-6">
              Serving the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Las Vegas Valley
              </span>
            </h2>
            <p className="text-foreground/70 leading-relaxed max-w-2xl mx-auto">
              Eazy Breezy Pools provides weekly pool service throughout Las Vegas, Henderson, Summerlin, and surrounding areas. Whether you're looking for reliable weekly pool maintenance in Las Vegas, Henderson pool service, or pool cleaning near me—we've got you covered.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {["Las Vegas", "Henderson", "Summerlin", "North Las Vegas"].map((area, i) => (
              <motion.div
                key={area}
                className="flex items-center gap-2 p-4 rounded-xl bg-secondary/40 border border-border/30 justify-center"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="font-medium text-sm">{area}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* SECTION 6: FINAL CTA */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/7 rounded-full blur-3xl" />

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Get Started</p>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Ready for an{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Eazy Breezy
              </span>{" "}
              Pool?
            </h2>
            <p className="text-foreground/65 text-lg mb-10">
              Let us handle your pool so you don't have to.
            </p>
            <CTAButtons />
          </motion.div>
        </div>
      </section>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
}