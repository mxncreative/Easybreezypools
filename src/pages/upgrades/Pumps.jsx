import React from 'react';
import UpgradePage from './UpgradePage';

export default function Pumps() {
  return (
    <UpgradePage
      keyword="Pool Pumps Las Vegas"
      title="Pool Pump Upgrades"
      subtitle="in Las Vegas"
      intro="Your pool pump is the heart of your system. A high-efficiency pump saves energy, reduces noise, and keeps your water circulating properly. Eazy Breezy can help you upgrade to a variable-speed pump that pays for itself over time."
      benefits={[
        { title: "Lower Energy Bills", desc: "Variable-speed pumps use up to 90% less energy than single-speed models." },
        { title: "Quieter Operation", desc: "Modern pumps run nearly silent compared to older single-speed models." },
        { title: "Better Water Quality", desc: "Consistent circulation means fewer algae issues and cleaner water." },
        { title: "Longer Equipment Life", desc: "Running at lower speeds puts less strain on your entire pool system." },
        { title: "Nevada Rebates Available", desc: "NV Energy offers rebates on qualifying variable-speed pump upgrades." },
        { title: "Quick Installation", desc: "Most pump upgrades can be completed in a single service visit." },
      ]}
      body={[
        "In Las Vegas, your pool pump runs year-round. That means your pump accounts for a significant portion of your home's energy use. Upgrading to a variable-speed pump is one of the smartest investments a Las Vegas pool owner can make.",
        "Single-speed pumps run at full blast 100% of the time — even when you don't need that much flow. Variable-speed pumps let you dial in exactly the right speed for each task, dramatically cutting energy consumption.",
        "Eazy Breezy Pools can assess your current setup, recommend the right pump for your pool size and features, and handle the full installation. We make it eazy.",
      ]}
      faqItems={[
        { q: "How much does a pool pump upgrade cost in Las Vegas?", a: "Cost varies depending on the pump model, your existing setup, and any applicable NV Energy rebates. Contact us for a free estimate." },
        { q: "How long does installation take?", a: "Typically one service visit — usually 2 to 3 hours." },
        { q: "Will a new pump work with my existing equipment?", a: "In most cases, yes. We'll evaluate your current setup before recommending a pump." },
      ]}
    />
  );
}