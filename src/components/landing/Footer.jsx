import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const LOGO_URL = "https://media.base44.com/images/public/user_698e4db1c68349fd92991392/65dc22ca5_Untitleddesign.png";

const services = [
  { label: "Weekly Pool Service", to: "/weekly-pool-service" },
  { label: "Green to Clean", to: "/weekly-pool-service" },
  { label: "Filter Cleaning", to: "/weekly-pool-service" },
  { label: "Equipment Checks", to: "/weekly-pool-service" },
];

const upgrades = [
  { label: "Pumps", to: "/upgrades/pumps" },
  { label: "Filters", to: "/upgrades/filters" },
  { label: "Heaters", to: "/upgrades/heaters" },
  { label: "Automation", to: "/upgrades/automation" },
  { label: "Saltwater Pools", to: "/upgrades/saltwater-pools" },
  { label: "Tile Cleaning", to: "/upgrades/tile-cleaning" },
  { label: "Acid & Chlorine Wash", to: "/upgrades/acid-chlorine-wash" },
];

const company = [
  { label: "Contact", to: "/contact" },
];

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="block text-slate-400 hover:text-cyan-400 text-sm transition-colors duration-200 py-1"
    >
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <motion.footer
      className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800/60"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src={LOGO_URL} alt="Eazy Breezy Pools" className="w-10 h-10 object-contain" />
              <span className="font-heading font-bold text-white text-lg leading-tight">Eazy Breezy Pools</span>
            </Link>
            <p className="text-slate-500 text-xs mb-2">Las Vegas Pool Service</p>
            <p className="text-slate-300 text-sm italic mb-4">"Pool Ownership Made Eazy."</p>
            <p className="text-slate-600 text-xs">Nevada License #NV20232866852</p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Services</h4>
            <div className="space-y-0.5">
              {services.map((s) => <FooterLink key={s.label} to={s.to}>{s.label}</FooterLink>)}
            </div>
          </div>

          {/* Column 3: Upgrades */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Upgrades</h4>
            <div className="space-y-0.5">
              {upgrades.map((u) => <FooterLink key={u.label} to={u.to}>{u.label}</FooterLink>)}
            </div>
          </div>

          {/* Column 4: Our Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Our Company</h4>
            <div className="space-y-0.5">
              {company.map((c) => <FooterLink key={c.label} to={c.to}>{c.label}</FooterLink>)}
            </div>
          </div>

          {/* Column 5: Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <a
              href="tel:9287337431"
              className="flex items-center gap-2 text-cyan-400 font-semibold mb-5 hover:text-cyan-300 transition-colors"
            >
              <Phone className="w-4 h-4" />
              (928) 733-7431
            </a>
            <Button
              size="sm"
              className="w-full bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-full shadow-md shadow-primary/20 text-xs"
              asChild
            >
              <a href="sms:9287337431?body=Hi! I'd like a free water test and estimate.">
                <ArrowRight className="w-3 h-3 mr-1" />
                Free Water Test & Estimate
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800/60 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} Eazy Breezy Pools. All rights reserved.</p>
          <p className="text-slate-700 text-xs">Las Vegas · Henderson · Summerlin · North Las Vegas</p>
        </div>
      </div>
    </motion.footer>
  );
}