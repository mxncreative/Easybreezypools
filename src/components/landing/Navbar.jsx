import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const LOGO_URL = "https://media.base44.com/images/public/user_698e4db1c68349fd92991392/65dc22ca5_Untitleddesign.png";

const upgradeLinks = [
  { label: "Pumps", to: "/upgrades/pumps" },
  { label: "Filters", to: "/upgrades/filters" },
  { label: "Heaters", to: "/upgrades/heaters" },
  { label: "Automation", to: "/upgrades/automation" },
  { label: "Saltwater Pools", to: "/upgrades/saltwater-pools" },
  { label: "Tile Cleaning", to: "/upgrades/tile-cleaning" },
  { label: "Acid & Chlorine Wash", to: "/upgrades/acid-chlorine-wash" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [upgradesOpen, setUpgradesOpen] = useState(false);
  const [mobileUpgradesOpen, setMobileUpgradesOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUpgradesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-background/90 backdrop-blur-xl border-b border-border/30 shadow-lg shadow-black/10' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Eazy Breezy Pools" className="w-14 h-14 object-contain" />
          <span className="font-heading font-bold text-xl hidden sm:block">Eazy Breezy Pools</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/weekly-pool-service" className="text-foreground/70 hover:text-primary text-sm font-medium transition-colors">Services</Link>

          {/* Eazier The Better dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setUpgradesOpen(!upgradesOpen)}
              className="flex items-center gap-1 text-foreground/70 hover:text-primary text-sm font-medium transition-colors"
            >
              Eazier The Better
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${upgradesOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {upgradesOpen && (
                <motion.div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-background/95 backdrop-blur-xl border border-border/40 rounded-2xl shadow-2xl shadow-black/30 overflow-hidden"
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="py-2">
                    {upgradeLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setUpgradesOpen(false)}
                        className="block px-4 py-2.5 text-sm text-foreground/75 hover:text-primary hover:bg-primary/8 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/contact" className="text-foreground/70 hover:text-primary text-sm font-medium transition-colors">Contact</Link>
          <Button
            size="sm"
            className="bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-full px-6 shadow-md shadow-primary/20"
            asChild
          >
            <a href="sms:9287337431?body=Hi! I'd like a free water test and estimate.">
              Free Estimate
            </a>
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/30 px-6 py-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="flex flex-col gap-1">
            <Link to="/weekly-pool-service" onClick={() => setMobileOpen(false)} className="text-foreground/80 hover:text-primary font-medium py-2.5">Services</Link>

            {/* Mobile Eazier The Better accordion */}
            <div>
              <button
                onClick={() => setMobileUpgradesOpen(!mobileUpgradesOpen)}
                className="flex items-center justify-between w-full text-foreground/80 hover:text-primary font-medium py-2.5"
              >
                Eazier The Better
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileUpgradesOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileUpgradesOpen && (
                <div className="pl-4 pb-2 flex flex-col gap-1">
                  {upgradeLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => { setMobileOpen(false); setMobileUpgradesOpen(false); }}
                      className="text-foreground/65 hover:text-primary text-sm py-2 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/contact" onClick={() => setMobileOpen(false)} className="text-foreground/80 hover:text-primary font-medium py-2.5">Contact</Link>

            <div className="flex gap-3 pt-3">
              <Button className="flex-1 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-full" asChild>
                <a href="sms:9287337431?body=Hi! I'd like a free water test and estimate.">Free Estimate</a>
              </Button>
              <Button variant="outline" className="border-primary/30 rounded-full" asChild>
                <a href="sms:9287337431"><Phone className="w-4 h-4" /></a>
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}