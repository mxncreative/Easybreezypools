import React from 'react';
import UpgradePage from './UpgradePage';

export default function Automation() {
  return (
    <UpgradePage
      keyword="Pool Automation Las Vegas"
      title="Pool Automation"
      subtitle="Control Your Pool from Anywhere"
      intro="Imagine controlling your pool's lights, temperature, pump speed, and cleaning schedule from your phone. Pool automation makes it possible — and Eazy Breezy can set it all up for you."
      benefits={[
        { title: "Control from Your Phone", desc: "Adjust your pool's settings from anywhere using a smartphone app." },
        { title: "Automated Schedules", desc: "Set your pump, heater, and lights to run automatically on your schedule." },
        { title: "Energy Savings", desc: "Smart scheduling runs equipment during off-peak hours to reduce costs." },
        { title: "Remote Troubleshooting", desc: "Catch equipment issues early with system alerts and diagnostics." },
        { title: "Integrates with Smart Home", desc: "Compatible with Google Home, Amazon Alexa, and other smart platforms." },
        { title: "Works with Existing Equipment", desc: "Most automation systems can be added to your existing pool setup." },
      ]}
      body={[
        "Pool automation is one of the most satisfying upgrades you can make as a pool owner. Instead of manually adjusting your pump, heater, and lights, a smart controller handles everything — and lets you manage it all from your phone.",
        "Leading brands like Pentair IntelliCenter, Hayward OmniLogic, and Jandy iAquaLink turn your phone into a full pool control panel. You can heat the pool before you get home, schedule the lights for a dinner party, or turn on the waterfall feature with a tap.",
        "Eazy Breezy installs and programs automation systems to work seamlessly with your existing equipment. We make the setup eazy and walk you through how to use everything before we leave.",
      ]}
      faqItems={[
        { q: "Can I add automation to my existing pool?", a: "In most cases, yes. Most modern automation systems are designed to integrate with existing pumps, heaters, lights, and sanitizers without requiring full replacement." },
        { q: "Which automation brand do you recommend?", a: "We work with Pentair, Hayward, and Jandy — all excellent choices. The best option depends on your existing equipment brand. We'll recommend what makes the most sense for your setup." },
        { q: "Is pool automation difficult to use?", a: "Not at all. Modern apps are very user-friendly. We'll set everything up and show you how to use it before we're done." },
      ]}
    />
  );
}