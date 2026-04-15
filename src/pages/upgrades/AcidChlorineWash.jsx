import React from 'react';
import UpgradePage from './UpgradePage';

export default function AcidChlorineWash() {
  return (
    <UpgradePage
      keyword="Pool Acid Wash Chlorine Wash Las Vegas"
      title="Acid & Chlorine Wash"
      subtitle="Las Vegas Pool Cleaning"
      intro="When your pool goes green or develops stubborn stains that regular cleaning won't fix, an acid or chlorine wash is the reset button your pool needs. Eazy Breezy brings pools back from the worst conditions."
      benefits={[
        { title: "Eliminates Algae Completely", desc: "A chlorine wash kills algae deep in the plaster surface — not just on top." },
        { title: "Removes Deep Staining", desc: "Mineral stains, organic staining, and discoloration are stripped away." },
        { title: "Restores Pool Appearance", desc: "Your pool surface comes back looking bright, clean, and refreshed." },
        { title: "Required After Neglect", desc: "Pools that have been left unserviced or turned green often require a wash to recover." },
        { title: "Extends Surface Life", desc: "Properly done, an acid wash can extend the life of your plaster by removing just the top layer." },
        { title: "Professional Safety", desc: "These are hazardous chemicals — let professionals handle them safely and correctly." },
      ]}
      body={[
        "Sometimes a pool gets away from you. Maybe it sat empty during a renovation, was neglected over a long winter, or was overcome by algae during a period without proper service. When that happens, regular cleaning isn't enough.",
        "A chlorine wash is done with water still in the pool and is used to kill and remove algae from the plaster surface. An acid wash requires the pool to be fully drained — a diluted acid solution is then applied directly to the dry plaster, penetrating into the pores to kill deeply embedded algae and remove stains and mineral deposits.",
        "These services require professional handling, proper PPE, and correct neutralization and disposal of chemicals. Eazy Breezy has the experience and equipment to do the job safely and get your pool looking like new again.",
      ]}
      faqItems={[
        { q: "What's the difference between a chlorine wash and an acid wash?", a: "A chlorine wash is performed with water still in the pool and is used to kill and remove algae from the plaster surface. An acid wash requires fully draining the pool — the acid is applied to the dry plaster and works by penetrating the pores to kill algae at the root and remove stains and mineral deposits." },
        { q: "How do I know if my pool needs a wash?", a: "If your pool has turned green, has persistent staining that won't respond to chemicals, or has been drained and left for an extended period, it likely needs a professional wash." },
        { q: "Does an acid wash damage the pool?", a: "When done correctly, an acid wash is safe and can be repeated as needed. It removes algae and staining from within the plaster pores without causing structural damage to the surface." },
      ]}
    />
  );
}