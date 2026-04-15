import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const LOGO_URL = "https://media.base44.com/images/public/user_698e4db1c68349fd92991392/65dc22ca5_Untitleddesign.png";

function WaterRipple() {
  const ripples = [
    { left: "30%", top: "60%", delay: 0 },
    { left: "50%", top: "70%", delay: 1.5 },
    { left: "70%", top: "80%", delay: 3 },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {ripples.map((r, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-primary/20"
          style={{ left: r.left, top: r.top, width: 100, height: 100 }}
          animate={{ scale: [1, 4], opacity: [0.3, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: r.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

export default function HeroSection({ heroImage }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Crystal clear Las Vegas pool"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/40" />
      </div>

      <WaterRipple />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="flex justify-center">
          {/* Left content */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Logo */}
            <motion.div
              className="flex justify-center mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            >
              <img
                src="https://media.base44.com/images/public/69ce9b45350d7129656d1580/02ad76be2_Untitleddesign.png"
                alt="Eazy Breezy Pools"
                className="w-52 sm:w-64 h-auto drop-shadow-2xl"
              />
            </motion.div>

            <motion.p
              className="text-primary font-body font-medium tracking-widest uppercase text-sm mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Las Vegas Pool Service
            </motion.p>

            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Pool Ownership{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Made Eazy.
              </span>
            </h1>

            <p className="text-foreground/80 text-lg sm:text-xl font-light leading-relaxed mb-4 max-w-xl mx-auto">
              Relax. We handle the cleaning, chemicals, and maintenance so your pool stays crystal clear—without the hassle.
            </p>

            <p className="text-muted-foreground text-sm mb-8">
              Professional weekly pool service across Las Vegas, Henderson, and Summerlin.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center">
              <Button
                size="lg"
                className="relative overflow-hidden bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold text-base px-8 py-6 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 group"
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
                className="border-primary/30 text-foreground font-medium text-base px-8 py-6 rounded-full hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
                asChild
              >
                <a href="sms:9287337431">
                  <Phone className="w-4 h-4 mr-2" />
                  Text (928) 733-7431
                </a>
              </Button>
            </div>

            <div className="mt-4 mb-2">
              <Link
                to="/weekly-pool-service"
                className="text-primary/70 hover:text-primary text-sm underline underline-offset-4 decoration-primary/30 hover:decoration-primary transition-colors"
              >
                View Weekly Service →
              </Link>
            </div>

            <p className="text-muted-foreground/60 text-xs text-center mt-3">
              Eazy Breezy Pools • Nevada License #NV20232866852
            </p>
          </motion.div>


        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,60 1440,80 L1440,120 L0,120 Z"
            fill="hsl(220 25% 6%)"
          />
        </svg>
      </div>
    </section>
  );
}