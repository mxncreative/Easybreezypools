import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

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

export default function SocialProof() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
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
            Trusted by Homeowners Across{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
              Las Vegas
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              className="relative p-8 rounded-2xl bg-card/60 border border-border/40 hover:border-primary/20 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-foreground/80 leading-relaxed mb-6 text-sm">
                "{testimonial.text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-muted-foreground text-xs">{testimonial.location}</p>
                </div>
                <StarRating count={testimonial.stars} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}