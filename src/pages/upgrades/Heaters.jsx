import React from 'react';
import UpgradePage from './UpgradePage';

export default function Heaters() {
  return (
    <UpgradePage
      keyword="Pool Heater Installation Las Vegas"
      title="Pool Heater Installation"
      subtitle="Las Vegas"
      intro="Las Vegas nights get cool — even in summer. A pool heater extends your swim season well into fall and makes those brisk spring mornings swim-ready. Eazy Breezy can help you choose and install the right heater for your pool."
      benefits={[
        { title: "Swim Year-Round", desc: "Las Vegas has mild winters. A heater lets you enjoy your pool 12 months a year." },
        { title: "Heat Pump Efficiency", desc: "Heat pumps are up to 5x more efficient than gas heaters for consistent everyday heating." },
        { title: "Gas Heaters Heat Fast", desc: "Gas heaters are ideal when you want to heat your pool quickly for a weekend party." },
        { title: "Solar Options Available", desc: "Solar heating uses free energy from the Las Vegas sun to warm your pool." },
        { title: "Professional Sizing", desc: "We size your heater based on your pool volume, usage, and budget." },
        { title: "Full Installation Service", desc: "We handle everything from equipment selection to final testing." },
      ]}
      body={[
        "There's nothing like jumping into a perfectly warm pool on a cool Las Vegas evening. While the summers here are scorching, desert nights and spring/fall weather can make an unheated pool uncomfortable.",
        "There are three main heater types: gas heaters heat quickly and work in any weather, heat pumps are energy-efficient for consistent use, and solar heaters are the most cost-effective option if you heat your pool daily.",
        "Eazy Breezy Pools can walk you through the pros and cons of each option based on how you use your pool. We handle the full installation and make sure everything is running safely and efficiently before we leave.",
      ]}
      faqItems={[
        { q: "What's the best pool heater for Las Vegas?", a: "For most Las Vegas homeowners who heat their pool regularly, a heat pump offers the best balance of efficiency and cost. Gas heaters are great for quick heat-up times. Solar is ideal if you heat daily and want to eliminate ongoing fuel costs." },
        { q: "How long does pool heater installation take?", a: "Most installations are completed in a single day, depending on the type of heater and your existing plumbing configuration." },
        { q: "How much does a pool heater cost to run in Las Vegas?", a: "Operating costs vary by heater type. Heat pumps are typically the most economical for regular use, while gas heaters cost more to run but heat faster. We can help you estimate costs based on your usage." },
      ]}
    />
  );
}