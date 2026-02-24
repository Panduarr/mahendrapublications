import Image from "next/image";
import React from "react";

function FeedBack() {
  return (
    <div className="bg-[#f3f3f3]">
      <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-4 px-6 ">
        <div className="grid grid-rows-1 sm:grid-rows-2 lg:grid-rows-3 border ">
          <div className="relative w-full h-auto">
            <Image
              src="/images/academia-analytics.jpg"
              alt="academia"
              width={220}
              height={90}
              className="w-full h-[170]"
            />
          </div>
          <div className="relative w-full h-auto">
            <Image
              src="/images/feedback.jpg"
              alt="academia"
              width={220}
              height={90}
              className="w-full h-[170]"
            />
          </div>
          <div className="px-5">
            <h2 className="text-2xl font-bold pb-2">Email alerts</h2>
            <p className="text-sm font-sans max-w-xs pb-2">
              Register to receive email alerts as soon as new content is
              published in IJASE.
            </p>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className=" w-full h-8 border rounded-sm bg-white"
            />
            <button className="bg-[#2880ba] text-white px-4 py-2 my-4">
              Submit
            </button>
          </div>
        </div>
        <div className="border">
          <Image
            src="/images/feedback1.jpg"
            alt="academia"
            width={220}
            height={90}
            className="w-full h-[180]"
          />
          <div className="relative overflow-hidden">
            <ul className="animate-scrollY h-[320px] space-y-3 text-[13px] text-[#2A2A2A]  font-serif px-4">
              <li>
                Investigating the Moisture Absorption Characteristics of a
                Composite Material Produced from Waste Plastic Filled with
                Pineapple Fibre Reinforcement
              </li>
              <li>
                Synthesis and Characterization of Proton Conducting Polymer
                Electrolytes based on Poly (N-vinyl pyrrolidone) and
                Polyvinylchloride
              </li>
              <li>
                Harmonic and Anharmonic Oscillator Models for Pure Vibrational
                Infrared Spectroscopy of Diatomic Molecules
              </li>
              <li>
                Design and Implementation of Solar Tracking System using LDR
                Sensor
              </li>
              <li>
                Consumer Perception of Environmentally Friendly Antimicrobial
                Textiles: a case study from India
              </li>
              <li>
                Phytochemical 6-Gingerol – A promising Drug of choice for
                COVID-19
              </li>
              <li>
                Corrosion Resistance of Ni Electrodeposited Co Doped ZnO
                Nanocomposite Thin Films in NaCl Solution
              </li>
              <li>
                A Review on Productivity and its Effect in Industrial
                Manufacturing
              </li>
              <li>
                Green Synthesis and Characterization of Zinc Oxide Nanoparticles
                using Ocimum Tenuiflorum
              </li>
              <li>Low Calorie High-Intensity Sweeteners</li>
              <li>
                A Review on Harmful Effects of Phenolic Antioxidants – Zebrafish
                as a Potential Model to Evaluate Toxicity
              </li>
              <li>
                Rigid and Non-Rigid Rotor Models for Microwave Rotational
                Spectroscopy of Diatomic Molecules
              </li>
              <li>
                Granulated Blast-Furnace Slag (GGBS) based Geopolymer Concrete -
                Review
              </li>
              <li>
                Solving a Demand-Supply Mismatch by Enabling a Value Chain
                Orientation
              </li>
              <li>
                Development of Enhanced Biometric Secured E-Payment System for
                User Friendly Transaction
              </li>
              <li>
                Isolation and Characterisation of Oleginous Microalgal Isolate
                Using FT-IR Spectroscopy
              </li>
              <li>
                CBR Predictive Model Development from Soil Index and Compaction
                Properties in case of Fine-Grained Soils of Debre–Tabor City,
                Ethiopia
              </li>
              <li>
                A Comparative Analysis of NIRF Ranking, NAAC Accreditation and
                NBA Accreditation
              </li>
              <li>
                Hyaluronic Acid - 2-Deoxy-D-Glucose Conjugate Act as a Promising
                Targeted Drug Delivery Option for the Treatment of COVID-19
              </li>
              <li>
                Preparation and Characterization of Low-Density
                Polyethylene-Thermoplastic Sago Starch Blends with Enhanced
                Biodegradability
              </li>
              <li>Hydrogels for Textile Applications - Review</li>
              <li>
                Synthesis and Characterization of Pure Nanosilver, Pineapple and
                Fig Capped Nanosilver with Potential as Smart Biomaterials for
                In-Vitro Studies
              </li>
              <li>
                Numerical Simulation of Novel Hybrid Solid Desiccant Bed for
                Drying
              </li>
              <li>
                Physico-Chemical Properties of Nicotine and Nicotine-Bitterness
                Inhibitor Mixtures in Aqueous Solution and the Role of Water in
                their Taste
              </li>
              <li>
                Laccase Enzyme in Nanotechnology and their Environmental
                Applications
              </li>
              <li>Applications of Nanotechnology – Review</li>
              <li>
                Performance of Salt Bridge in Microbial Fuel Cell at Various
                Agarose Concentrations for Treating Sugar Industrial Effluent
              </li>
              <li>
                Novel Cycloaliphatic Cashew Nut Shell Liquid Derivatives and
                their use as Isocyanate Protective Groups
              </li>
              <li>On Intuitionistic Fuzzy Soft Ideal Topological Spaces</li>
              <li>
                Vibrational Spectroscopic Studies (FT-IR, FT-Raman, UV) and
                Molecular Docking Analysis of Ebilfumin Drugs with Quantum
                Chemical Calculations
              </li>
            </ul>
          </div>
        </div>
        <div className="border">
          <Image
            src="/images/submit.jpg"
            alt="academia"
            width={220}
            height={90}
            className="w-full h-[180]"
          />
          <h3 className="text-2xl font-bold font-sans">Conference Proceedings</h3>
          <div className="relative overflow-hidden">
            
            <ul className="animate-scrollY  h-[320px] space-y-3 text-[13px] text-[#2A2A2A]  font-serif px-4">
              <li>
                International Seminar on Recent scenario in biotechnology
                innovations, 22nd February 2019
              </li>
              <li>
                Nationa Seminar on Contemporary Advances in Biotechnology, 25th
                January 2018
              </li>
              <li>
                National Conference on Advanced Materials for Photovoltaic and
                Supercapacitors-(NCAMPS ‘17), November 23, 2017
              </li>
              {/* dupilcate */}
              <li>
                International Seminar on Recent scenario in biotechnology
                innovations, 22nd February 2019
              </li>
              <li>
                Nationa Seminar on Contemporary Advances in Biotechnology, 25th
                January 2018
              </li>
              <li>
                National Conference on Advanced Materials for Photovoltaic and
                Supercapacitors-(NCAMPS ‘17), November 23, 2017
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeedBack;
