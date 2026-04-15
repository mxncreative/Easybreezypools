import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import StickyMobileCTA from '@/components/landing/StickyMobileCTA';

function CTAButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button
        size="lg"
        className="bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold text-base px-8 py-6 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl transition-all duration-300 group"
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

export default function UpgradePage({ title, subtitle, keyword, intro, benefits, body, faqItems }) {
  return (
    <div className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">{keyword}</p>
            <h1 className="font-heading text-5xl sm:text-6xl font-bold leading-tight mb-6">
              {title}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
                {subtitle}
              </span>
            </h1>
            <p className="text-foreground/70 text-lg leading-relaxed mb-10 max-w-xl mx-auto">{intro}</p>
            <CTAButtons />
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      {benefits && benefits.length > 0 && (
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl font-bold mb-4">
                Why It{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">Matters</span>
              </h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((b, i) => (
                <motion.div
                  key={i}
                  className="flex gap-4 p-6 rounded-2xl bg-card/50 border border-border/40 hover:border-primary/25 transition-all duration-300"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">{b.title}</p>
                    <p className="text-muted-foreground text-sm">{b.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Body content */}
      {body && (
        <section className="py-16">
          <div className="max-w-3xl mx-auto px-6">
            <div className="prose prose-invert prose-lg max-w-none text-foreground/75 leading-relaxed space-y-5">
              {body.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqItems && faqItems.length > 0 && (
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-6">
            <motion.h2
              className="font-heading text-4xl font-bold text-center mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Common{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">Questions</span>
            </motion.h2>
            <div className="space-y-4">
              {faqItems.map((faq, i) => (
                <motion.div
                  key={i}
                  className="p-6 rounded-2xl bg-card/50 border border-border/40"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <p className="font-semibold text-foreground mb-2">{faq.q}</p>
                  <p className="text-muted-foreground text-sm">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
        <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Ready to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">Upgrade?</span>
            </h2>
            <p className="text-foreground/65 mb-8">Reach out and we'll make it eazy.</p>
            <CTAButtons />
          </motion.div>
        </div>
      </section>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
}