import React from 'react';
import { motion } from 'framer-motion';
import { Shield, MapPin, Calendar, Award } from 'lucide-react';

const trustItems = [
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Award, label: "NV License #NV20232866852" },
  { icon: MapPin, label: "Serving All Las Vegas Valley" },
  { icon: Calendar, label: "Reliable Weekly Service" },
];

export default function TrustBar() {
  return (
    <section className="relative py-8 border-y border-border/50 bg-secondary/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              className="flex items-center gap-3 justify-center"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-foreground/80 text-sm font-medium">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}