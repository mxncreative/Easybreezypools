import React from 'react';
import UpgradePage from './UpgradePage';

export default function SaltwaterPools() {
  return (
    <UpgradePage
      keyword="Saltwater Pool Conversion Las Vegas"
      title="Saltwater Pool"
      subtitle="Conversion in Las Vegas"
      intro="Tired of buying and handling chlorine? A saltwater pool generates its own chlorine naturally — giving you softer water, lower maintenance costs, and a more enjoyable swimming experience. Eazy Breezy makes the conversion simple."
      benefits={[
        { title: "Softer, Gentler Water", desc: "Saltwater is much gentler on skin, eyes, and swimwear than traditionally chlorinated pools." },
        { title: "Consistent Sanitization", desc: "Salt chlorine generators produce a steady level of chlorine automatically." },
        { title: "Lower Chemical Costs", desc: "Stop buying chlorine tablets and shock treatments week after week." },
        { title: "Less Odor", desc: "No more strong chlorine smell — saltwater pools have a more natural, neutral scent." },
        { title: "Healthier Swimming", desc: "Reduced exposure to harsh chemicals is better for your family's skin and respiratory health." },
        { title: "Easy Conversion", desc: "Most traditional pools can be converted to saltwater in a single service visit." },
      ]}
      body={[
        "Saltwater pools have become the preferred choice for Las Vegas homeowners who want a more enjoyable, low-hassle pool experience. Despite the name, saltwater pools aren't like the ocean — the salt level is very low, roughly the same as a human tear.",
        "The salt is fed into a chlorine generator (called a salt cell) that uses electrolysis to produce chlorine naturally. This means consistent sanitization without the spikes and crashes that come with manual chlorine dosing.",
        "Converting your existing pool to saltwater is a straightforward process. Eazy Breezy will install the salt cell and controller, add the initial salt to your pool, and balance your water chemistry for a smooth transition.",
      ]}
      faqItems={[
        { q: "Is a saltwater pool really better?", a: "For most homeowners, yes. The water feels better, it requires less manual chemical dosing, and long-term chemical costs are lower. The upfront cost of the salt system is typically offset within 1–2 years." },
        { q: "Can any pool be converted to saltwater?", a: "Most pools can be converted. We'll inspect your equipment and surfaces before recommending a conversion to make sure everything is compatible." },
        { q: "Do saltwater pools still need maintenance?", a: "Yes — you still need to balance pH, alkalinity, and other chemistry. The difference is that chlorine is generated automatically rather than added manually." },
      ]}
    />
  );
}