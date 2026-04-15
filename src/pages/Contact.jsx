import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Star, Quote, ArrowRight, Shield, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import StickyMobileCTA from '@/components/landing/StickyMobileCTA';

const testimonials = [
  {
    name: "Sarah M.",
    location: "Henderson, NV",
    text: "Best pool service we've ever had. They show up every week like clockwork, and our pool has never looked better. Truly effortless.",
    stars: 5,
  },
  {
    name: "Mike R.",
    location: "Summerlin, NV",
    text: "We switched to Eazy Breezy after a bad experience with another company. Night and day difference. Professional, friendly, and thorough.",
    stars: 5,
  },
  {
    name: "Jennifer L.",
    location: "Las Vegas, NV",
    text: "I used to spend my weekends fighting with pool chemicals. Now I just enjoy my pool. These guys are worth every penny.",
    stars: 5,
  },
  {
    name: "David K.",
    location: "Henderson, NV",
    text: "Responsive, reliable, and reasonably priced. Our pool went from green to crystal clear in no time. Couldn't be happier.",
    stars: 5,
  },
  {
    name: "Amanda T.",
    location: "North Las Vegas, NV",
    text: "Finally found a pool company that actually shows up when they say they will. Highly recommend Eazy Breezy to anyone in the valley.",
    stars: 5,
  },
  {
    name: "Carlos V.",
    location: "Summerlin, NV",
    text: "Great communication and the pool always looks spotless after they come. Makes owning a pool so much more enjoyable.",
    stars: 5,
  },
];

const areas = [
  "Las Vegas",
  "Henderson",
  "Summerlin",
  "North Las Vegas",
  "Spring Valley",
  "Enterprise",
  "Whitney",
  "Paradise",
];

function StarRating({ count }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
      ))}
    </div>
  );
}

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">Get In Touch</p>
            <h1 className="font-heading text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Let's Talk About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Your Pool
              </span>
            </h1>
            <p className="text-foreground/70 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Ready for a cleaner, stress-free pool? Reach out and we'll get you set up with a free water test and estimate.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT METHODS */}
      <section className="pb-24 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-6">

            {/* Text CTA */}
            <motion.a
              href="sms:9287337431?body=Hi! I'd like a free water test and estimate."
              className="group flex flex-col items-center text-center p-10 rounded-3xl bg-gradient-to-br from-primary/20 to-cyan-400/10 border border-primary/30 hover:border-primary/60 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/30 transition-colors">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-heading text-2xl font-bold mb-2">Text Us</h2>
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                The fastest way to reach us. Send a text and we'll get back to you quickly.
              </p>
              <p className="text-primary font-semibold text-xl mb-5">(928) 733-7431</p>
              <span className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold px-6 py-3 rounded-full text-sm group-hover:shadow-lg group-hover:shadow-primary/25 transition-all">
                Free Water Test & Estimate
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.a>

            {/* Call CTA */}
            <motion.a
              href="tel:7028422320"
              className="group flex flex-col items-center text-center p-10 rounded-3xl bg-card/60 border border-border/40 hover:border-primary/30 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary/10 transition-colors">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-heading text-2xl font-bold mb-2">Call Us</h2>
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                Prefer to talk? Give us a call and we'll answer any questions you have.
              </p>
              <p className="text-primary font-semibold text-xl mb-5">(928) 733-7431</p>
              <span className="inline-flex items-center gap-2 border border-primary/30 text-foreground font-medium px-6 py-3 rounded-full text-sm group-hover:bg-primary/10 group-hover:border-primary/50 transition-all">
                Call Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.a>
          </div>

          {/* Trust badges */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              Licensed & Insured
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Award className="w-4 h-4 text-primary" />
              NV License #NV20232866852
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="w-4 h-4 fill-accent text-accent" />
              5-Star Rated Service
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Where We Serve</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Serving the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Las Vegas Valley
              </span>
            </h2>
            <p className="text-foreground/65 max-w-xl mx-auto">
              We provide reliable weekly pool service throughout the greater Las Vegas area. If you're nearby, we'd love to help.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {areas.map((area, i) => (
              <motion.div
                key={area}
                className="flex items-center gap-2 p-4 rounded-xl bg-secondary/40 border border-border/30 justify-center"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="font-medium text-sm">{area}</span>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="text-center text-muted-foreground text-sm mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Not sure if we serve your area? Text us at <a href="sms:9287337431" className="text-primary hover:underline">(928) 733-7431</a> and we'll let you know.
          </motion.p>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">5-Star Rated</p>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold">
              What Our Customers{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Are Saying
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="relative p-8 rounded-2xl bg-card/60 border border-border/40 hover:border-primary/20 transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Quote className="w-7 h-7 text-primary/20 mb-4" />
                <p className="text-foreground/80 leading-relaxed mb-6 text-sm">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{t.name}</p>
                    <p className="text-muted-foreground text-xs">{t.location}</p>
                  </div>
                  <StarRating count={t.stars} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
        <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Ready to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                Get Started?
              </span>
            </h2>
            <p className="text-foreground/65 mb-8">No stress. No hassle. Just a clean, beautiful pool.</p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold text-base px-10 py-6 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl transition-all duration-300 group"
              asChild
            >
              <a href="sms:9287337431?body=Hi! I'd like a free water test and estimate.">
                <span className="flex items-center gap-2">
                  Free Water Test & Estimate
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
}