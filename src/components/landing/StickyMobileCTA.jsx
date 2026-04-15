import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <div className="bg-background/95 backdrop-blur-xl border-t border-border/50 px-4 py-3 flex gap-3">
            <Button
              className="flex-1 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-full py-6 shadow-lg shadow-primary/20"
              asChild
            >
              <a href="sms:9287337431?body=Hi! I'd like a free water test and estimate.">
                <ArrowRight className="w-4 h-4 mr-2" />
                Free Estimate
              </a>
            </Button>

            <Button
              variant="outline"
              className="flex-1 border-primary/30 text-foreground font-medium rounded-full py-6"
              asChild
            >
              <a href="sms:9287337431">
                <Phone className="w-4 h-4 mr-2" />
                Text Now
              </a>
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}