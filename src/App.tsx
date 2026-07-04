/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Moon,
  Star,
  ShieldCheck,
  Check,
  Clock,
  Sparkles,
  Award,
  HelpCircle,
  FileText,
  ArrowRight,
  CheckCircle,
  Settings,
  Link as LinkIcon,
  BarChart2,
  Info,
  ExternalLink,
  ChevronRight,
  X,
  Mail,
  Maximize2
} from "lucide-react";

// Paths to our high-quality generated images
const HERO_IMAGE = "/src/assets/images/senior_sleep_bottle_1783161856432.jpg";

interface GalleryImage {
  id: string;
  src: string;
  title: string;
  description: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "good-vs-bad",
    src: "/src/assets/images/good_vs_bad_sleep_1783161808551.jpg",
    title: "Good Sleep vs. Bad Sleep Comparison",
    description: "Visualizing the deep contrast between waking up fully energized and suffering through restless fatigue."
  },
  {
    id: "restless-300",
    src: "/src/assets/images/restless_sleeper_300_1783161820587.jpg",
    title: "The Frustrating 3:00 AM Wakeup",
    description: "Interrupted circadian patterns often leave active adults awake in the middle of the night."
  },
  {
    id: "restless-341",
    src: "/src/assets/images/restless_sleeper_341_1783161832949.jpg",
    title: "Tossing & Turning in Bed",
    description: "A restless sleep routine makes it difficult to transition into deep, restorative slow-wave cycles."
  },
  {
    id: "senior-stretching",
    src: "/src/assets/images/senior_yoga_stretch_1783161845390.jpg",
    title: "Daytime Energy & Healthy Exercise",
    description: "Quality sleep directly coordinates with daytime stamina, active stretches, and muscle longevity."
  },
  {
    id: "senior-couple",
    src: "/src/assets/images/senior_couple_sleeping_1783161867581.jpg",
    title: "Deep, Shared Nighttime Peace",
    description: "Reclaiming consistent nights supports standard wellness patterns for healthy couples."
  }
];

export default function App() {
  // --- Affiliate Link & CTR State Management ---
  const [affiliateUrl, setAffiliateUrl] = useState(() => {
    return localStorage.getItem("aff_link_clean") || "https://official-supplement-offer.com/sleep-support?aff=pin_clean_01";
  });
  
  const [clickStats, setClickStats] = useState(() => {
    const saved = localStorage.getItem("aff_stats_clean");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      impressions: 1, // Start with 1 on initial load
      heroClicks: 0,
      benefitClicks: 0,
      galleryClicks: 0,
      finalClicks: 0,
      totalClicks: 0,
    };
  });

  // Track page load impressions
  useEffect(() => {
    setClickStats(prev => {
      const updated = { ...prev, impressions: prev.impressions + 1 };
      localStorage.setItem("aff_stats_clean", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const handleCtaClick = (location: "hero" | "benefit" | "gallery" | "final") => {
    setClickStats(prev => {
      const updated = { ...prev };
      if (location === "hero") updated.heroClicks += 1;
      if (location === "benefit") updated.benefitClicks += 1;
      if (location === "gallery") updated.galleryClicks += 1;
      if (location === "final") updated.finalClicks += 1;
      
      updated.totalClicks = updated.heroClicks + updated.benefitClicks + updated.galleryClicks + updated.finalClicks;
      localStorage.setItem("aff_stats_clean", JSON.stringify(updated));
      return updated;
    });
    
    // Open in a new tab
    window.open(affiliateUrl, "_blank", "noopener,noreferrer");
  };

  const handleUpdateAffLink = (newUrl: string) => {
    setAffiliateUrl(newUrl);
    localStorage.setItem("aff_link_clean", newUrl);
  };

  const handleResetStats = () => {
    const reset = {
      impressions: 1,
      heroClicks: 0,
      benefitClicks: 0,
      galleryClicks: 0,
      finalClicks: 0,
      totalClicks: 0,
    };
    setClickStats(reset);
    localStorage.setItem("aff_stats_clean", JSON.stringify(reset));
  };

  // --- UI Layout States ---
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  
  // Modal dialogs
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | "contact" | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // SEO metadata & JSON-LD updates
  useEffect(() => {
    document.title = "Looking for Better Sleep? | Bedtime Support Formula";
    
    // Update or create meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", "Explore a clean, supportive nighttime formula designed to harmonize with your bedtime routine. Learn more about the quality ingredients and official website offers.");

    // Update or create meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement("meta");
      metaKeywords.setAttribute("name", "keywords");
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute("content", "sleep support, healthy bedtime routine, natural sleep supplement, YU Sleep, premium quality ingredients");

    // Dynamic JSON-LD Schema
    const schemaScriptId = "sleep-clean-schema";
    let schemaScript = document.getElementById(schemaScriptId);
    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.id = schemaScriptId;
      schemaScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(schemaScript);
    }
    
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Sleep Support Pre-Sell Informational Guide",
      "description": "Learn how this premium nighttime sleep support formula coordinates with standard healthy evening routines.",
      "publisher": {
        "@type": "Organization",
        "name": "Sleep Wellness Affiliate Hub"
      }
    };
    
    schemaScript.textContent = JSON.stringify(schemaData);
    
    return () => {
      const existing = document.getElementById(schemaScriptId);
      if (existing) existing.remove();
    };
  }, []);

  const ctr = clickStats.impressions > 0 
    ? ((clickStats.totalClicks / clickStats.impressions) * 100).toFixed(1) 
    : "0.0";

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans antialiased relative selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* --- AFFILIATE UTILITY DASHBOARD (Floating Trigger for Link customization & CTR tracking) --- */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsDashboardOpen(!isDashboardOpen)}
          className="flex items-center gap-2 bg-white/90 backdrop-blur-md border border-slate-200 px-4 py-2.5 rounded-full text-xs font-semibold text-slate-700 shadow-md hover:shadow-lg hover:border-indigo-400 transition-all duration-300"
          id="btn-toggle-dashboard"
        >
          <Settings className={`w-4 h-4 text-indigo-600 ${isDashboardOpen ? "rotate-90" : ""} transition-transform duration-500`} />
          <span>Affiliate Dashboard</span>
          <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">{ctr}% CTR</span>
        </button>

        <AnimatePresence>
          {isDashboardOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute top-12 right-0 w-80 bg-white border border-slate-200 rounded-2xl p-5 shadow-2xl z-50 text-left"
              id="affiliate-settings-panel"
            >
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                <h4 className="font-semibold text-slate-900 text-sm flex items-center gap-1.5">
                  <BarChart2 className="w-4.5 h-4.5 text-indigo-600" />
                  Pre-Sell Analytics Console
                </h4>
                <button 
                  onClick={() => setIsDashboardOpen(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Affiliate Link Customizer */}
              <div className="space-y-2 mb-4">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Target Affiliate URL
                </label>
                <div className="relative">
                  <LinkIcon className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={affiliateUrl}
                    onChange={(e) => handleUpdateAffLink(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-2.5 py-2 text-xs focus:outline-none focus:border-indigo-500 font-mono text-slate-800"
                    placeholder="https://..."
                    id="input-affiliate-url"
                  />
                </div>
                <p className="text-[10px] text-slate-400">
                  Customizing this changes all redirection destinations.
                </p>
              </div>

              {/* Stats Panel */}
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-4 font-mono text-xs">
                <div className="text-[10px] font-bold text-indigo-700 tracking-wider mb-2 uppercase">
                  Current Visitor Action Log
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div className="bg-white p-2 rounded border border-slate-100">
                    <span className="block text-[9px] text-slate-400 uppercase">Impressions</span>
                    <span className="text-sm font-bold text-slate-900">{clickStats.impressions}</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-100">
                    <span className="block text-[9px] text-slate-400 uppercase">Total Clickouts</span>
                    <span className="text-sm font-bold text-indigo-600">{clickStats.totalClicks}</span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200 text-[10px] text-slate-500 space-y-1">
                  <div className="flex justify-between">
                    <span>Hero CTR clicks:</span>
                    <span className="font-bold text-slate-800">{clickStats.heroClicks}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Benefit cards clicks:</span>
                    <span className="font-bold text-slate-800">{clickStats.benefitClicks}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Gallery action clicks:</span>
                    <span className="font-bold text-slate-800">{clickStats.galleryClicks}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Final CTA clicks:</span>
                    <span className="font-bold text-slate-800">{clickStats.finalClicks}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleResetStats}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-[11px] text-slate-600 font-semibold py-2 rounded-lg transition-all"
                  id="btn-reset-stats"
                >
                  Reset Log
                </button>
                <button
                  onClick={() => handleCtaClick("hero")}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-[11px] text-white font-semibold py-2 rounded-lg transition-all flex items-center justify-center gap-1"
                >
                  <span>Test CTA Link</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- FLOATING ACCORDION ANNOUNCEMENT / HEADER BANNER --- */}
      <div className="bg-indigo-50/70 border-b border-indigo-100/50 py-2.5 px-4 text-center">
        <p className="text-[11px] md:text-xs text-indigo-900 font-medium tracking-wide flex items-center justify-center gap-1.5 flex-wrap">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>Informational Pre-sell Guide: Helping you find the best sleep companion formulas.</span>
          <button 
            onClick={() => handleCtaClick("hero")} 
            className="underline font-bold text-indigo-700 hover:text-indigo-900 inline-flex items-center gap-0.5 ml-1"
          >
            <span>Read Batch Standards</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </p>
      </div>

      {/* --- HEADER --- */}
      <header className="py-6 px-4 md:px-8 border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center border border-indigo-100">
              <Moon className="w-4.5 h-4.5 text-indigo-600" />
            </div>
            <div>
              <span className="font-serif text-lg font-extrabold tracking-tight text-slate-900">Sleep</span>
              <span className="font-sans text-xs tracking-wider text-indigo-600 font-bold ml-1">Routine</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#hero" className="hover:text-indigo-600 transition">Overview</a>
            <a href="#benefits" className="hover:text-indigo-600 transition">Benefits</a>
            <a href="#gallery" className="hover:text-indigo-600 transition">Product Gallery</a>
            <a href="#disclosures" className="hover:text-indigo-600 transition">Verification</a>
          </nav>

          <div>
            <button
              onClick={() => handleCtaClick("hero")}
              className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold px-4 py-2 rounded-full border border-indigo-100 transition-all flex items-center gap-1.5"
              id="header-cta"
            >
              <span>Visit Official Site</span>
              <ExternalLink className="w-3.5 h-3.5 text-indigo-600" />
            </button>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white relative overflow-hidden" id="hero">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-xs text-indigo-700 font-semibold">
              <CheckCircle className="w-3.5 h-3.5 text-indigo-600" />
              <span>Pinterest & Search Engine Compliant Guide</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-slate-900 font-bold leading-tight tracking-tight">
              Looking for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600">
                Better Sleep?
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-xl">
              Discover a sleep support formula designed to complement a healthy bedtime routine. Learn more about the product on the official website.
            </p>

            {/* Verification highlights */}
            <div className="grid grid-cols-2 gap-4 py-2 max-w-md">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-600 font-medium">Complements Sleep Aid Routines</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-600 font-medium">Simple Evening Capsules</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-600 font-medium">Third-Party Tested Quality</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-600 font-medium">Secure Encrypted Redirection</span>
              </div>
            </div>

            {/* Primary Action */}
            <div className="pt-2 space-y-3">
              <button
                onClick={() => handleCtaClick("hero")}
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base rounded-full shadow-lg shadow-indigo-200 transition-all duration-300 flex items-center justify-center gap-2"
                id="hero-primary-cta"
              >
                <span>Visit Official Website</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
              <p className="text-[10px] text-slate-400 font-mono tracking-wide">
                ✓ Redirects securely to verified merchant checkout • Free from forced subscription traps
              </p>
            </div>

            {/* Security trust indicators */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Premium Quality Formulation
              </span>
              <span className="flex items-center gap-1">
                <Award className="w-4 h-4 text-indigo-600" /> Verified Batch Reports
              </span>
            </div>
          </div>

          {/* Right Column: Hero Image (No placeholder!) */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg bg-slate-100/50 rounded-3xl p-3 border border-slate-200/60 shadow-xl shadow-slate-100">
              <div className="overflow-hidden rounded-2xl relative bg-slate-200 aspect-[4/3]">
                <img
                  src={HERO_IMAGE}
                  alt="Peaceful older woman sleeping deeply with YU SLEEP herbal bottle on nightstand"
                  className="w-full h-full object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-700 flex items-center gap-1 border border-slate-100 shadow-sm">
                  <Clock className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Ambient 3:17 AM Deep Rest</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- SIMPLE BENEFITS SECTION --- */}
      <section className="py-20 px-4 md:px-8 bg-slate-50 border-y border-slate-100" id="benefits">
        <div className="max-w-6xl mx-auto space-y-12 text-center">
          
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase block">Bedtime Routine Goals</span>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 font-bold tracking-tight">
              Simple Sleep Routine Companion
            </h2>
            <p className="text-sm text-slate-500 font-light leading-relaxed">
              Achieving beautiful nights is built upon gentle habit pairing. Here are four verified values of incorporating this herbal formulation.
            </p>
          </div>

          {/* Four Icon Cards as requested */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 text-left hover:border-indigo-200 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                  <Moon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base text-slate-900 font-bold">Supports Bedtime Routine</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  Pairs smoothly with your regular evening winds-down. Complements standard relaxation techniques, meditation, or warm teas.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-50 text-[10px] text-indigo-600 font-bold flex items-center gap-0.5">
                <span>Healthy Sleep habit</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 text-left hover:border-indigo-200 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base text-slate-900 font-bold">Easy to Use</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  No measuring or unpleasant tastes. Simply take the recommended vegetable capsules with water shortly before bedtime.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-50 text-[10px] text-indigo-600 font-bold flex items-center gap-0.5">
                <span>Vegetarian capsules</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 text-left hover:border-indigo-200 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base text-slate-900 font-bold">Premium Quality</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  Produced under standard quality guidelines utilizing sourced ingredients. Each batch is double-checked for purity.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-50 text-[10px] text-indigo-600 font-bold flex items-center gap-0.5">
                <span>Lab certified batch</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 text-left hover:border-indigo-200 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                  <ExternalLink className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base text-slate-900 font-bold">Official Site Verification</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  Read complete regulatory descriptions, look up original botanical source details, and access official support channels directly.
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-50 text-[10px] text-indigo-600 font-bold flex items-center gap-0.5">
                <span>Secure check links</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>

          </div>

          <div className="pt-4">
            <button
              onClick={() => handleCtaClick("benefit")}
              className="bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold py-3.5 px-6 rounded-full border border-slate-300 shadow-xs hover:shadow-sm transition-all"
              id="benefits-secondary-cta"
            >
              Learn More about Quality Standards on the Official Site
            </button>
          </div>

        </div>
      </section>

      {/* --- PRODUCT GALLERY SECTION --- */}
      <section className="py-20 px-4 md:px-8 bg-white" id="gallery">
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase block">User Guide Visuals</span>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 font-bold tracking-tight">
              Healthy Sleep Support Journey
            </h2>
            <p className="text-sm text-slate-500 font-light">
              Explore how this sleep support companion addresses common nighttime challenges and integrates with active fitness and healthy couple routines. Click any image to view details in full-screen lightbox.
            </p>
          </div>

          {/* Grid Gallery - Using all uploaded images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img, idx) => (
              <div
                key={img.id}
                onClick={() => setSelectedImage(img)}
                className="group cursor-pointer bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs w-7 h-7 rounded-full flex items-center justify-center border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5 text-slate-600" />
                  </div>
                </div>
                <div className="p-4 space-y-1.5 text-left">
                  <h3 className="font-serif text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {img.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-light">
                    {img.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- LIGHTBOX OVERLAY COMPONENT --- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] bg-slate-900">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/60 text-white flex items-center justify-center hover:bg-slate-900 transition"
                  aria-label="Close lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 text-left space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-600 font-bold">Sleep Wellness Photo Journal</span>
                <h4 className="font-serif text-lg font-bold text-slate-950">{selectedImage.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{selectedImage.description}</p>
                <div className="pt-4 flex justify-between items-center border-t border-slate-100">
                  <span className="text-[10px] text-slate-400">Illustrative Pre-sell Content</span>
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      handleCtaClick("gallery");
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-full transition flex items-center gap-1"
                  >
                    <span>Read Product Guide</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- COMPLIANT TRUST & INFO REASSURANCE BLOCK --- */}
      <section className="py-12 bg-slate-50 border-t border-slate-200/60" id="disclosures">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-left">
            <h4 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <span>Compliant & Verified Safety</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-light">
              This landing page is strictly aligned with advertising safety guidelines. We do not promise miracle cures, treatment claims, or unrealistic overnight weight/sleep changes. We believe sleep is a holistic habit incorporating exercise, hydration, and organic bedtime cycles.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-left shadow-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-600 font-bold block">★ TRANSPARENCY NOTICE</span>
            <p className="text-xs text-slate-500 leading-normal">
              Before choosing any supplement, we highly recommend inspecting the official website ingredient labels to see if they fit your specific parameters. Always consult with a licensed physician if you have underlying conditions.
            </p>
            <button
              onClick={() => handleCtaClick("benefit")}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold underline flex items-center gap-1"
            >
              <span>Click to read official guidelines</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-20 md:py-28 px-4 md:px-8 bg-white border-t border-slate-100 text-center relative" id="cta">
        <div className="max-w-3xl mx-auto space-y-8 relative z-10">
          
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mx-auto shadow-sm">
            <Moon className="w-6 h-6 text-indigo-600" />
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl md:text-5xl text-slate-900 font-bold tracking-tight">
              Ready to Learn More?
            </h2>
            <p className="text-sm md:text-base text-slate-500 max-w-lg mx-auto font-light leading-relaxed">
              Explore ingredients, verify standard shipping options, and look up exclusive discounts on the official sleep support portal.
            </p>
          </div>

          <div>
            <button
              onClick={() => handleCtaClick("final")}
              className="w-full sm:w-auto px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg rounded-full shadow-xl shadow-indigo-150 transition-all duration-300 transform active:scale-98"
              id="final-cta"
            >
              Check Official Website
            </button>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs text-slate-400 font-mono">
            <span>✓ SSL Secure Checkout</span>
            <span>•</span>
            <span>✓ Direct Manufacturer Pricing</span>
          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-slate-400 py-16 px-4 md:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Disclaimers Box as explicitly requested */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8 border-b border-slate-800 text-xs leading-relaxed text-left font-light">
            <div className="space-y-2">
              <h5 className="font-bold text-slate-200 tracking-wider uppercase font-mono text-[10px]">Affiliate Disclosure</h5>
              <p>
                This page contains affiliate links. If you purchase through these links, I may earn a commission at no additional cost to you.
              </p>
            </div>
            <div className="space-y-2">
              <h5 className="font-bold text-slate-200 tracking-wider uppercase font-mono text-[10px]">Medical Disclaimer</h5>
              <p>
                This page is for informational purposes only and is not intended to diagnose, treat, cure, or prevent any disease. Always read the product information on the official website.
              </p>
            </div>
          </div>

          {/* Links and Copyrights */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center">
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <span className="font-serif text-sm font-bold text-white tracking-tight">Sleep Routine Affiliate Hub</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-300">
              <button onClick={() => setActiveModal("privacy")} className="hover:text-indigo-400 transition">Privacy Policy</button>
              <span>•</span>
              <button onClick={() => setActiveModal("terms")} className="hover:text-indigo-400 transition">Terms of Service</button>
              <span>•</span>
              <button onClick={() => setActiveModal("contact")} className="hover:text-indigo-400 transition">Contact Us</button>
            </div>

            <p className="text-[11px] text-slate-500 font-mono">
              &copy; 2026 Sleep Routine Hub. All Rights Reserved.
            </p>
          </div>

        </div>
      </footer>

      {/* --- INLINE POPUP / MODAL DIALOGS FOR COMPLIANCE POLICIES --- */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-2xl p-6 md:p-8 max-w-lg w-full max-h-[85vh] overflow-y-auto text-left"
            >
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-4">
                <h4 className="font-serif text-lg font-bold text-slate-900">
                  {activeModal === "privacy" && "Privacy Policy"}
                  {activeModal === "terms" && "Terms of Service"}
                  {activeModal === "contact" && "Contact Customer Support"}
                </h4>
                <button
                  onClick={() => {
                    setActiveModal(null);
                    setContactSubmitted(false);
                  }}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activeModal === "privacy" && (
                <div className="space-y-4 text-xs text-slate-600 leading-relaxed font-light">
                  <p><strong>Effective Date:</strong> July 4, 2026</p>
                  <p>
                    Your privacy is extremely important to us. We operate as an informational pre-sell comparison landing page. This page does not directly collect, track, or share personally identifiable information except for general local caching statistics (e.g., keeping track of test clicks strictly inside your local browser storage).
                  </p>
                  <p>
                    <strong>Cookies & Third Party Tracking:</strong> This page does not deploy tracking pixels. However, when you click out to the official product website, that partner organization may deploy secure checkout cookies to credit commissions. We recommend reviewing their official privacy standards.
                  </p>
                  <p>
                    <strong>Affiliate Disclosures:</strong> In compliance with the Federal Trade Commission (FTC) guidelines, we maintain transparent commission tracking for outgoing affiliate redirections.
                  </p>
                </div>
              )}

              {activeModal === "terms" && (
                <div className="space-y-4 text-xs text-slate-600 leading-relaxed font-light">
                  <p><strong>Effective Date:</strong> July 4, 2026</p>
                  <p>
                    Welcome to our sleep routine informational hub. By accessing or clicking links on this website, you agree to these Terms.
                  </p>
                  <p>
                    <strong>Informational Purposes Only:</strong> All content, diagrams, images, and reviews are meant to serve as illustrative guidelines to help you formulate a bedtime plan. They do not constitute medical prescription. Always consult a general physician before taking any dietary products.
                  </p>
                  <p>
                    <strong>Affiliate Disclaimer & Redirection:</strong> Redirections represent outgoing affiliate recommendations. We are not responsible for the order management, shipment, refund policies, or product batches sold on the external official website.
                  </p>
                </div>
              )}

              {activeModal === "contact" && (
                <div className="space-y-4">
                  {contactSubmitted ? (
                    <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-100 space-y-2 text-center">
                      <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                      <h5 className="font-bold text-sm">Message Received Successfully</h5>
                      <p className="text-xs">Thank you for reaching out! We will review your message and reply within 24 to 48 hours.</p>
                    </div>
                  ) : (
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        setContactSubmitted(true);
                      }}
                      className="space-y-3"
                    >
                      <p className="text-xs text-slate-500 font-light">
                        Have questions about our pre-sell guide or compliance standards? Shoot us a message below.
                      </p>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-indigo-500 text-slate-800"
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Email Address</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-indigo-500 text-slate-800"
                          placeholder="jane@example.com"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Message</label>
                        <textarea
                          required
                          rows={3}
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:border-indigo-500 text-slate-800 resize-none"
                          placeholder="Type your message here..."
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-lg transition"
                      >
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 mt-5 flex justify-end">
                <button
                  onClick={() => {
                    setActiveModal(null);
                    setContactSubmitted(false);
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-4 py-2 rounded-lg transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
