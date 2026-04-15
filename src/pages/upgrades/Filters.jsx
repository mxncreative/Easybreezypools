import React from 'react';
import UpgradePage from './UpgradePage';

export default function Filters() {
  return (
    <UpgradePage
      keyword="Pool Filter Cleaning & Upgrades Las Vegas"
      title="Pool Filter Cleaning"
      subtitle="& Upgrades"
      intro="A clean filter is a happy pool. Whether your filter needs a deep clean or it's time for a full upgrade, Eazy Breezy Pools keeps your filtration running at peak performance so your water stays crystal clear."
      benefits={[
        { title: "Cleaner Water", desc: "A properly functioning filter removes debris, bacteria, and contaminants from your pool." },
        { title: "Less Chemical Use", desc: "Good filtration reduces the amount of chemicals needed to keep water balanced." },
        { title: "Protects Your Pump", desc: "A clogged filter forces your pump to work harder, shortening its lifespan." },
        { title: "Improved Circulation", desc: "Clean filters allow water to flow freely through your system." },
        { title: "Extended Filter Life", desc: "Regular cleaning and maintenance extends the life of your cartridges or DE grids." },
        { title: "All Filter Types Serviced", desc: "We work with cartridge, sand, and DE (diatomaceous earth) filters." },
      ]}
      body={[
        "Las Vegas pools deal with heavy dust, debris, and hard water — all of which take a toll on your filter. Most filters should be cleaned every 3–6 months, but many homeowners go much longer without servicing them.",
        "A dirty filter can't do its job. Water clarity suffers, chemical balance becomes harder to maintain, and your pump has to work overtime. The result? Higher energy bills, more algae, and premature equipment failure.",
        "Eazy Breezy offers standalone filter cleaning services as well as complete filter upgrades. If your current filter is undersized or outdated, we can help you find a better fit for your pool's volume and usage.",
      ]}
      faqItems={[
        { q: "How often should I clean my pool filter in Las Vegas?", a: "Due to wind, dust, and heavy use, we recommend cleaning your filter every 3–4 months in Las Vegas — more often if you use your pool heavily or have a lot of surrounding landscaping." },
        { q: "What's the difference between cartridge, sand, and DE filters?", a: "Cartridge filters are low maintenance and common in residential pools. Sand filters are durable and self-backwashing. DE filters offer the finest filtration. We can help you determine which is best for your setup." },
        { q: "Do you service all filter brands?", a: "Yes — we work with all major brands including Pentair, Hayward, Jandy, and more." },
      ]}
    />
  );
}