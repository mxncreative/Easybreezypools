import React from 'react';
import UpgradePage from './UpgradePage';

export default function TileCleaning() {
  return (
    <UpgradePage
      keyword="Pool Tile Cleaning Las Vegas"
      title="Pool Tile Cleaning"
      subtitle="Las Vegas"
      intro="Las Vegas hard water leaves calcium deposits and scaling on your pool tile over time. Left untreated, this buildup can damage your tile and make your pool look neglected. Eazy Breezy restores your tile to like-new condition."
      benefits={[
        { title: "Removes Calcium Scale", desc: "Hard water deposits are removed from the waterline tile using professional techniques." },
        { title: "Protects Your Tile", desc: "Built-up scale can eventually damage grout and tile surfaces — regular cleaning prevents costly repairs." },
        { title: "Improves Appearance", desc: "Clean tile makes your entire pool look newer and better maintained." },
        { title: "Las Vegas Expertise", desc: "We understand the unique mineral and water hardness challenges specific to Southern Nevada." },
        { title: "No Harsh Chemicals on Tile", desc: "We use professional methods that are effective without damaging your tile or grout." },
        { title: "Part of a Regular Service Plan", desc: "Tile cleaning can be added to your weekly service schedule for ongoing maintenance." },
      ]}
      body={[
        "Las Vegas has some of the hardest water in the country. That hard water leaves behind calcium carbonate deposits — commonly called calcium scale — that build up along your pool's waterline tile over time.",
        "At first it looks like a faint white ring. Over time, it thickens into a rough, unsightly crust that's difficult to remove and can eventually pit and damage your tile. The longer it's left, the harder it is to treat.",
        "Eazy Breezy uses professional tile cleaning methods to safely remove calcium scale and mineral buildup without damaging your pool's finish. We can also recommend water chemistry adjustments to slow future buildup.",
      ]}
      faqItems={[
        { q: "How often should pool tile be cleaned in Las Vegas?", a: "Due to extreme water hardness, we recommend professional tile cleaning 1–2 times per year. Light scale can often be maintained with regular brushing during weekly service." },
        { q: "What method do you use to clean pool tile?", a: "We use a combination of professional scale removers and hand tools appropriate for your tile type. For heavy buildup, bead blasting may be recommended." },
        { q: "Can I prevent calcium buildup?", a: "Keeping your water chemistry balanced — especially calcium hardness and pH — is the best way to slow scale formation. We monitor this as part of our weekly service." },
      ]}
    />
  );
}