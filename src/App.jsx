import React, { useState } from 'react';
import flyerImage from './assets/kaychem-flyer.png';
import { 
  Flame, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Layers, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Calculator, 
  Gauge, 
  Fuel, 
  Wrench, 
  ChevronRight, 
  Building2, 
  Mail, 
  ExternalLink,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // WhatsApp & Contact settings
  const [phone] = useState("+263 78 637 7804");
  const [whatsappNumber] = useState("263786377804"); // international format without +

  // Calculator State
  const [carbonWeightKg, setCarbonWeightKg] = useState(1000);
  const [carbonGradeGpt, setCarbonGradeGpt] = useState(3500); // 3500 g/t Au
  const [strippingEfficiency, setStrippingEfficiency] = useState(99.2);

  // Quote Form State
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    service: 'Gold Carbon Elution',
    carbonQuantity: '1 Tonne',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Calculations
  const totalGoldGramsInCarbon = (carbonWeightKg / 1000) * carbonGradeGpt;
  const estimatedRecoveredGrams = (totalGoldGramsInCarbon * (strippingEfficiency / 100)).toFixed(1);
  const estimatedOunces = (estimatedRecoveredGrams / 31.1035).toFixed(2);
  const estimatedTurnaround = carbonWeightKg <= 1000 ? "24 - 36 Hours" : "36 - 48 Hours";

  const handleWhatsAppQuote = () => {
    const text = encodeURIComponent(
      `Hello Kaychem Team, I would like an elution quote for:\n` +
      `- Carbon Weight: ${carbonWeightKg} kg\n` +
      `- Estimated Grade: ${carbonGradeGpt} g/t\n` +
      `- Expected Yield: ~${estimatedRecoveredGrams}g (${estimatedOunces} oz)\n` +
      `Please let me know your availability at your Msasa facility.`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Also build a quick whatsapp redirect option
  };

  return (
    <div className="min-h-screen bg-[#090b10] text-gray-100 font-sans selection:bg-amber-500 selection:text-black">
      {/* Top Banner Bar */}
      <div className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 text-black text-xs md:text-sm font-semibold py-1.5 px-4 text-center tracking-wide flex flex-wrap items-center justify-center gap-2 md:gap-4">
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 inline" /> 26 Whites Way, Msasa, Harare
        </span>
        <span className="hidden md:inline">|</span>
        <span className="flex items-center gap-1.5 font-bold">
          <Phone className="w-3.5 h-3.5 inline" /> Call or WhatsApp: 
          <a href={`tel:${phone.replace(/\s+/g, '')}`} className="underline hover:text-white transition-colors">{phone}</a>
        </span>
        <span className="hidden lg:inline">|</span>
        <span className="hidden lg:flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> High-Recovery Elution Systems & Boilers
        </span>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#090b10]/90 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3 shrink-0 mr-4">
              <a href="#" className="flex flex-col">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center font-black text-black shadow-lg shadow-amber-500/20">
                    <Flame className="w-6 h-6 text-black fill-current" />
                  </div>
                  <div className="text-2xl font-black tracking-wider text-white">
                    K<span className="text-amber-400">Λ</span>YCH<span className="text-amber-400">≡</span>M
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="h-0.5 w-12 bg-amber-400"></div>
                  <span className="text-[10px] tracking-widest uppercase font-bold text-gray-400">Pvt Ltd</span>
                </div>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center space-x-6 text-sm font-medium text-gray-300">
              <a href="#services" className="hover:text-amber-400 transition-colors">Services</a>
              <a href="#boilers" className="hover:text-amber-400 transition-colors">Industrial Boilers</a>
              <a href="#calculator" className="hover:text-amber-400 transition-colors">Recovery Calculator</a>
              <a href="#process" className="hover:text-amber-400 transition-colors">Our Process</a>
              <a href="#location" className="hover:text-amber-400 transition-colors">Msasa Facility</a>
              <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
            </nav>

            {/* Header Action Buttons */}
            <div className="hidden sm:flex items-center space-x-3">
              <a 
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 text-sm font-semibold transition-all"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>{phone}</span>
              </a>
              <a 
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 text-sm font-semibold transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>
              <a 
                href="#calculator" 
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold text-sm hover:from-amber-400 hover:to-yellow-400 transition-all shadow-md shadow-amber-500/20 hover:scale-[1.02]"
              >
                <span>Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-gray-800 text-gray-300 hover:text-white"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0e1118] border-b border-white/10 px-4 pt-3 pb-6 space-y-3">
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
            >
              Services
            </a>
            <a 
              href="#boilers" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
            >
              Industrial Boilers
            </a>
            <a 
              href="#calculator" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
            >
              Recovery Calculator
            </a>
            <a 
              href="#process" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
            >
              Our Process
            </a>
            <a 
              href="#location" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
            >
              Msasa Location
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-200 hover:text-amber-400 font-medium"
            >
              Contact Us
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <a 
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us Directly
              </a>
              <a 
                href="#calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-amber-500 text-black font-bold text-sm"
              >
                Calculate Elution Batch
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 industrial-grid">
        {/* Glow ambient spots */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headline and Pitch */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                <span>HARARE'S PREMIER GOLD PROCESSING HUB</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Gold Carbon <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500">
                  Elution Services
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-200 mt-2 font-mono">
                  & Industrial Boilers
                </span>
              </h1>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Operating at <strong>26 Whites Way, Msasa</strong> (along Mutare Road), Harare, Kaychem Pvt Ltd delivers maximum gold yield through high-temperature elution stripping, high-pressure industrial steam boilers, and complete metallurgical security.
              </p>

              {/* Tagline Box from Flyer */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-black/80 to-[#141822] border-l-4 border-amber-500 shadow-lg">
                <div className="text-xs uppercase tracking-wider text-amber-400 font-bold mb-1">Our Commitment</div>
                <div className="text-lg sm:text-xl font-black text-white italic tracking-wide">
                  "FOR BEST RESULTS, CHOOSE KAYCHEM"
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href="#calculator"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-extrabold text-sm sm:text-base hover:from-amber-400 hover:to-yellow-400 shadow-xl shadow-amber-500/20 flex items-center gap-2 hover:scale-[1.02] transition-all"
                >
                  <Calculator className="w-5 h-5" />
                  <span>Estimate Carbon Recovery</span>
                </a>

                <a 
                  href={`https://wa.me/${whatsappNumber}?text=Hello%20Kaychem,%20I%20would%20like%20to%20inquire%20about%20your%20Elution%20and%20Boiler%20Services%20in%20Msasa.`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-[#18202f] hover:bg-[#202b3f] text-emerald-400 border border-emerald-500/40 font-bold text-sm sm:text-base flex items-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Key Trust Signals */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-amber-400">99%+</div>
                  <div className="text-xs text-gray-400 font-medium">Stripping Efficiency</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-white">24-48h</div>
                  <div className="text-xs text-gray-400 font-medium">Fast Turnaround</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-amber-400">100%</div>
                  <div className="text-xs text-gray-400 font-medium">Secured & Witnessed</div>
                </div>
              </div>

            </div>

            {/* Right Column: Visual Card with Official Flyer Branding */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Glowing border card */}
                <div className="relative rounded-2xl bg-[#12151e] border-2 border-amber-500/40 p-3 shadow-2xl shadow-amber-500/20 overflow-hidden group">
                  
                  {/* Actual Flyer Image */}
                  <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-black">
                    <img 
                      src={flyerImage} 
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/kaychem-flyer.png';
                      }}
                      alt="Kaychem Gold Carbon Elution Services" 
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Badge Overlay */}
                    <div className="absolute top-3 right-3 px-3 py-1 bg-black/85 backdrop-blur-md rounded-full border border-amber-400 text-amber-300 text-xs font-bold tracking-wide">
                      Official Service Flyer
                    </div>

                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 text-center">
                      <p className="text-xs text-gray-300 font-medium">
                        Heavy-Duty Industrial Boilers & Complete Elution Circuits
                      </p>
                      <p className="text-amber-400 font-bold text-sm">
                        26 Whites Way, Msasa, Harare
                      </p>
                    </div>
                  </div>

                  {/* Quick Feature Badges below card */}
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-black/60 border border-white/5 text-gray-300">
                      <Flame className="w-4 h-4 text-amber-400" />
                      <span>High Steam Temp</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-black/60 border border-white/5 text-gray-300">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>24/7 Security</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES & SERVICES */}
      <section id="services" className="py-20 bg-[#0e111a] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
              Comprehensive Metallurgy & Steam Solutions
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Engineered for Maximum Gold Recovery
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mt-3">
              We provide mining enterprises, cooperatives, and small-to-large-scale miners with certified elution stripping and high-calibre boiler operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Gold Carbon Elution
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Advanced desorption of loaded activated carbon utilizing pressurized Zadra and Anglo American Research Laboratory (AARL) elution systems.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>High recovery rates achieving &lt;50 g/t barren carbon</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Acid wash scaling removal (HCl) pre-treatment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Efficient desorption of fine and coarse carbon</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Flame className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Industrial Boilers & Steam
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                High-capacity industrial steam boilers dedicated to gold processing circuits, maintaining steady operational temperatures up to 130°C.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Steam supply for elution columns & heat exchangers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Boiler leasing, installation & steam line maintenance</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>High safety compliance & certified pressure vessels</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Gauge className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Electrowinning & Smelting
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Closed-circuit electrowinning cells with high surface area cathodes for direct gold deposition, followed by induction smelting into gold bars.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Clean cathode sludge harvesting with zero loss</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Direct client witnessing of smelting and weighing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Fidelity Printers & Refiners (FPR) compliant handling</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Layers className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Carbon Reactivation & Regeneration
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Restore spent carbon adsorption kinetics so your activated carbon can be recycled into CIP/CIL tanks with optimal activity.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Thermal rotary kiln reactivation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Screening and attrition loss minimization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Substantial cost reduction on new carbon purchasing</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Fuel className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Gold Mining Chemicals & Reagents
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Supply of high-grade process chemicals required for elution, leaching, cyanidation, pH control, and smelting fluxes.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Sodium Cyanide (NaCN) & Caustic Soda (NaOH)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Hydrochloric acid (HCl) & activated coconut carbon</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Smelting fluxes (Borax, Silica, Soda Ash, Nitre)</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Metallurgical Plant Consulting
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                On-site auditing and troubleshooting of CIP/CIL circuits, boiler energy efficiency, and cyanide destruction compliance.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Carbon-in-Leach gold recovery audits</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Boiler sizing and steam pipework engineering</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Tailings management & recovery optimization</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* BOILERS HIGHLIGHT SECTION */}
      <section id="boilers" className="py-20 relative bg-[#090b10] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#121622] via-[#10131a] to-[#0a0c10] border border-amber-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20">
                  <Flame className="w-4 h-4" />
                  <span>SPECIALIZED MINING BOILERS</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  High-Pressure Boilers Purpose-Built for Gold Stripping
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Temperature control is the single most critical variable in gold carbon elution. Kaychem operates and supplies heavy-duty industrial boilers that maintain pressurized, stable steam flow to heat your pregnant eluant solution to optimal desorption levels (110°C - 130°C).
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                      <Gauge className="w-4 h-4" /> Rapid Heat Exchange
                    </div>
                    <p className="text-xs text-gray-400">Guarantees faster elution cycles and saves hours on every batch cycle.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                      <Fuel className="w-4 h-4" /> Multi-Fuel Adaptability
                    </div>
                    <p className="text-xs text-gray-400">Engineered for dependable operation across diesel, coal, and electrical firing.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                      <Wrench className="w-4 h-4" /> Boiler Hire & Maintenance
                    </div>
                    <p className="text-xs text-gray-400">Available for contract elution at our Msasa plant or site delivery & setup.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                      <ShieldCheck className="w-4 h-4" /> Certified Safety Rated
                    </div>
                    <p className="text-xs text-gray-400">Equipped with calibrated pressure relief valves, sight glasses & safety locks.</p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <a 
                    href={`https://wa.me/${whatsappNumber}?text=Hello%20Kaychem,%20I%20need%20details%20regarding%20Boilers%20for%20Gold%20Processing.`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20"
                  >
                    <span>Inquire About Boilers</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Boiler Diagram / Specs Box */}
              <div className="lg:col-span-5 bg-black/80 rounded-2xl p-6 border border-white/10 shadow-inner">
                <div className="border-b border-white/10 pb-4 mb-4 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Specifications</span>
                    <h5 className="text-lg font-bold text-white">Kaychem Boiler Plant</h5>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 text-xs font-mono font-semibold">
                    Msasa Facility
                  </span>
                </div>

                <div className="space-y-3.5 text-xs sm:text-sm">
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-400">Operating Temperature</span>
                    <span className="font-mono font-bold text-amber-400">110°C - 135°C</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-400">System Pressure</span>
                    <span className="font-mono font-bold text-white">3.5 - 5.5 Bar (Pressurized)</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-400">Compatible Elution</span>
                    <span className="font-mono font-bold text-white">Zadra / AARL Columns</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-400">Carbon Batch Capacity</span>
                    <span className="font-mono font-bold text-amber-400">500 kg to 5,000 kg / run</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-400">Continuous Duty Cycle</span>
                    <span className="font-mono font-bold text-white">24/7 Monitored Operation</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-gray-400">Client Witnessing</span>
                    <span className="font-mono font-bold text-emerald-400">Allowed & Welcomed</span>
                  </div>
                </div>

                <div className="mt-6 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center">
                  <span className="text-xs text-amber-300 font-medium">
                    🔥 Our steam power delivers maximum stripped gold yield with zero thermal dips.
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE CARBON ELUTION & RECOVERY CALCULATOR */}
      <section id="calculator" className="py-20 bg-[#0e111a] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20 mb-3">
              <Calculator className="w-4 h-4" />
              <span>INTERACTIVE ESTIMATOR</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Gold Carbon Elution Yield Estimator
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mt-2">
              Calculate your projected gold recovery based on your carbon batch mass and head grade.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-[#141824] rounded-3xl border border-amber-500/30 p-6 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              
              {/* Sliders & Inputs */}
              <div className="space-y-6">
                
                {/* Weight slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-gray-300">
                      Loaded Carbon Weight (kg)
                    </label>
                    <span className="px-3 py-1 rounded-lg bg-black/60 font-mono text-amber-400 font-bold text-sm border border-white/10">
                      {carbonWeightKg.toLocaleString()} kg
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="200" 
                    max="5000" 
                    step="100"
                    value={carbonWeightKg}
                    onChange={(e) => setCarbonWeightKg(Number(e.target.value))}
                    className="w-full accent-amber-500 h-2 bg-gray-700 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-500 mt-1">
                    <span>200 kg (Small Batch)</span>
                    <span>1,000 kg</span>
                    <span>5,000 kg (Industrial Batch)</span>
                  </div>
                </div>

                {/* Grade slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-gray-300">
                      Estimated Carbon Grade (g/tonne Au)
                    </label>
                    <span className="px-3 py-1 rounded-lg bg-black/60 font-mono text-amber-400 font-bold text-sm border border-white/10">
                      {carbonGradeGpt.toLocaleString()} g/t
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="500" 
                    max="12000" 
                    step="250"
                    value={carbonGradeGpt}
                    onChange={(e) => setCarbonGradeGpt(Number(e.target.value))}
                    className="w-full accent-amber-500 h-2 bg-gray-700 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-500 mt-1">
                    <span>500 g/t</span>
                    <span>3,500 g/t (Average)</span>
                    <span>12,000 g/t (High Grade)</span>
                  </div>
                </div>

                {/* Stripping Efficiency */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-gray-300">
                      Kaychem Stripping Efficiency
                    </label>
                    <span className="px-3 py-1 rounded-lg bg-emerald-950/60 font-mono text-emerald-400 font-bold text-sm border border-emerald-500/20">
                      {strippingEfficiency}%
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="95" 
                    max="99.8" 
                    step="0.1"
                    value={strippingEfficiency}
                    onChange={(e) => setStrippingEfficiency(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-2 bg-gray-700 rounded-lg cursor-pointer"
                  />
                  <span className="text-[11px] text-gray-400">
                    High-efficiency pressurized steam elution delivers 99%+ recovery down to barren levels.
                  </span>
                </div>

              </div>

              {/* Result Summary Box */}
              <div className="bg-gradient-to-b from-black to-[#0d1017] rounded-2xl p-6 border border-amber-500/40 text-center space-y-5 shadow-inner">
                
                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold">
                  Projected Recovery
                </span>

                <div className="py-2">
                  <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 font-mono">
                    {Number(estimatedRecoveredGrams).toLocaleString()} g
                  </div>
                  <div className="text-sm font-bold text-gray-300 mt-1">
                    ≈ {estimatedOunces} Troy Ounces of Gold
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-left text-xs">
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <div className="text-gray-400">Total Gold In Carbon</div>
                    <div className="font-bold text-white text-sm font-mono">{totalGoldGramsInCarbon.toFixed(1)} g</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <div className="text-gray-400">Est. Turnaround</div>
                    <div className="font-bold text-amber-400 text-sm font-mono">{estimatedTurnaround}</div>
                  </div>
                </div>

                <button 
                  onClick={handleWhatsAppQuote}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/30 hover:scale-[1.02]"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Send Batch to WhatsApp</span>
                </button>

                <p className="text-[11px] text-gray-500">
                  *Note: Final yield depends on certified head assay and electrowinning cathode harvest.
                </p>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 5-STEP ELUTION PROCESS WALKTHROUGH */}
      <section id="process" className="py-20 bg-[#090b10] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
              Transparent Metallurgical Process
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              From Loaded Carbon to Bullion Bar
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mt-2">
              Every step at our Msasa facility is executed with maximum precision, security, and client visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            
            {/* Step 1 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">01</div>
              <h4 className="text-base font-bold text-white mb-2">Intake & Assaying</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Loaded carbon batch is weighed and verified under security cameras in Msasa. Representative head samples are taken for gold grade determination.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">02</div>
              <h4 className="text-base font-bold text-white mb-2">Acid Wash</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Dilute hydrochloric acid wash strips calcium carbonate, copper, and base metal scales, unblocking the carbon pores for pure gold elution.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">03</div>
              <h4 className="text-base font-bold text-white mb-2">Steam Elution</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Industrial boiler drives hot pressurized eluant solution (120°C+, NaOH + NaCN) through the column, stripping gold into the pregnant solution.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">04</div>
              <h4 className="text-base font-bold text-white mb-2">Electrowinning</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Pregnant solution enters our high-efficiency electrowinning cells. Pure gold ions are electroplated onto stainless steel wire mesh cathodes.
              </p>
            </div>

            {/* Step 5 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">05</div>
              <h4 className="text-base font-bold text-white mb-2">Smelting & Bar Handover</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Gold sludge is calcined, mixed with smelting flux, and cast into bullion bars ready for delivery or deposit at Fidelity Printers and Refiners.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* STRATEGIC LOCATION: MSASA ALONG MUTARE ROAD */}
      <section id="location" className="py-20 bg-[#0e111a] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-r from-[#141824] to-[#10131d] rounded-3xl border border-amber-500/30 p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20">
                  <MapPin className="w-4 h-4" />
                  <span>PRIME MINING LOGISTICS HUB</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Strategically Located at 26 Whites Way, Msasa
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Our processing and boiler facilities are located at <strong>26 Whites Way, Msasa</strong> (along Mutare Road), Harare. Msasa is Harare’s premier heavy industrial and mining supply corridor, offering fast transit access from major gold mining belts across Zimbabwe including Mashonaland East, Mutoko, Bindura, Shamva, Chegutu, and Manicaland.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-xl bg-black/50 border border-white/5 space-y-1">
                    <span className="font-bold text-amber-400 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4" /> Physical Address
                    </span>
                    <p className="text-gray-300">26 Whites Way, Msasa (Along Mutare Road), Harare, Zimbabwe</p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/50 border border-white/5 space-y-1">
                    <span className="font-bold text-amber-400 flex items-center gap-1.5">
                      <Clock className="w-4 h-4" /> Operating Hours
                    </span>
                    <p className="text-gray-300">Mon - Sat: 07:30 - 17:30<br /><span className="text-emerald-400 font-semibold">24/7 continuous for active elution runs</span></p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <a 
                    href="https://maps.google.com/?q=26+Whites+Way+Msasa+Harare+Zimbabwe" 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm flex items-center gap-2 transition-all shadow-md"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a 
                    href={`https://wa.me/${whatsappNumber}?text=Hello%20Kaychem,%20I%20am%20coming%20to%20your%20facility%20at%2026%20Whites%20Way,%20Msasa,%20Harare.`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 font-bold text-sm flex items-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Get Directions on WhatsApp</span>
                  </a>
                </div>

              </div>

              {/* Map Preview Graphic */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/80 p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
                      <span className="text-sm font-bold text-white">Facility Status: Open</span>
                    </div>
                    <span className="text-xs text-amber-400 font-mono">26 Whites Way</span>
                  </div>

                  <div className="h-44 rounded-xl bg-[#1a202c] flex flex-col items-center justify-center p-4 text-center border border-white/5 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    <MapPin className="w-10 h-10 text-amber-400 animate-bounce mb-2 relative z-10" />
                    <div className="relative z-10 font-bold text-white text-base">KAYCHEM PVT LTD</div>
                    <div className="relative z-10 text-xs text-gray-300">26 Whites Way, Msasa, Harare</div>
                    <div className="relative z-10 text-[11px] text-amber-400 mt-1">Along Mutare Road Corridor • Heavy Transport Access</div>
                  </div>

                  <div className="text-xs text-gray-400 space-y-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                      <span>Dedicated heavy offloading bay for carbon bags & drums</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                      <span>Armed security escort support available upon request</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* CONTACT & BOOKING FORM */}
      <section id="contact" className="py-20 bg-[#090b10] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                  Get In Touch
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  Ready to Process Your Carbon?
                </h3>
                <p className="text-gray-400 text-sm sm:text-base mt-3 leading-relaxed">
                  Reach out today to schedule your carbon elution run, book industrial boiler hire, or discuss tailored metallurgical support for your mine.
                </p>
              </div>

              <div className="space-y-4">
                <a 
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#141824] border border-white/5 hover:border-amber-500/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Direct Call / Hotline</div>
                    <div className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                      {phone}
                    </div>
                  </div>
                </a>

                <a 
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#141824] border border-white/5 hover:border-emerald-500/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                    <MessageCircle className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">WhatsApp Instant Chat</div>
                    <div className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                      Fastest Response Time
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#141824] border border-white/5">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Msasa Plant</div>
                    <div className="text-sm font-semibold text-white">
                      26 Whites Way, Msasa (Along Mutare Road), Harare, Zimbabwe
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="lg:col-span-7 bg-[#141824] rounded-3xl border border-white/10 p-8 sm:p-10 shadow-2xl">
              <h4 className="text-2xl font-bold text-white mb-2">Request an Elution / Boiler Quote</h4>
              <p className="text-gray-400 text-xs sm:text-sm mb-6">
                Fill out the details below and our metallurgical team in Msasa will contact you immediately.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h5 className="text-lg font-bold text-white">Thank You for Choosing Kaychem!</h5>
                  <p className="text-sm text-gray-300">
                    Your inquiry has been received. You can also send this directly to our metallurgical desk on WhatsApp for immediate priority scheduling:
                  </p>
                  <a 
                    href={`https://wa.me/${whatsappNumber}?text=Hi%20Kaychem,%20I%20just%20submitted%20a%20request%20for%20${quoteForm.service}%20(${quoteForm.carbonQuantity}).%20My%20name%20is%20${quoteForm.name}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm transition-all"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>Open in WhatsApp Now</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Your Full Name / Mining Company
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. John Moyo / Shamva Mining Co."
                        value={quoteForm.name}
                        onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="+263 77 ..."
                        value={quoteForm.phone}
                        onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Service Required
                      </label>
                      <select 
                        value={quoteForm.service}
                        onChange={(e) => setQuoteForm({...quoteForm, service: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400"
                      >
                        <option value="Gold Carbon Elution">Gold Carbon Elution</option>
                        <option value="Industrial Boiler Hire / Steam">Industrial Boiler Hire / Steam</option>
                        <option value="Electrowinning & Smelting">Electrowinning & Smelting</option>
                        <option value="Carbon Reactivation">Carbon Reactivation</option>
                        <option value="Chemicals Supply">Chemicals Supply</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Carbon Batch Quantity (Est.)
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g. 500kg, 1 Tonne, 2.5 Tonnes"
                        value={quoteForm.carbonQuantity}
                        onChange={(e) => setQuoteForm({...quoteForm, carbonQuantity: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Batch Notes / Specific Requirements (Optional)
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="Specify your mine location, expected date for delivery to Msasa, or custom boiler questions..."
                      value={quoteForm.message}
                      onChange={(e) => setQuoteForm({...quoteForm, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-400"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold text-base transition-all shadow-xl shadow-amber-500/20 hover:scale-[1.01]"
                  >
                    Submit Batch Request for Best Results
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-white/10 py-12 text-gray-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
            
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-amber-500 flex items-center justify-center font-black text-black">
                  <Flame className="w-4 h-4 fill-current" />
                </div>
                <div className="text-xl font-black tracking-wider text-white">
                  K<span className="text-amber-400">Λ</span>YCH<span className="text-amber-400">≡</span>M <span className="text-xs text-gray-400 font-normal">Pvt Ltd</span>
                </div>
              </div>
              <p className="max-w-sm text-gray-400 text-xs leading-relaxed">
                Leaders in Gold Carbon Elution and Industrial Boilers for gold processing. Dedicated to maximum bullion recovery, rapid cycle turnaround, and transparent metallurgical service in Zimbabwe.
              </p>
              <div className="text-amber-400 font-semibold italic text-xs">
                "FOR BEST RESULTS, CHOOSE KAYCHEM"
              </div>
            </div>

            <div>
              <div className="text-white font-bold mb-3 text-sm">Services</div>
              <ul className="space-y-2">
                <li><a href="#services" className="hover:text-amber-400">Gold Carbon Elution</a></li>
                <li><a href="#boilers" className="hover:text-amber-400">Industrial Boilers for Gold Processing</a></li>
                <li><a href="#services" className="hover:text-amber-400">Electrowinning & Smelting</a></li>
                <li><a href="#services" className="hover:text-amber-400">Carbon Reactivation & Regeneration</a></li>
                <li><a href="#services" className="hover:text-amber-400">Mining Chemicals & Reagents</a></li>
              </ul>
            </div>

            <div>
              <div className="text-white font-bold mb-3 text-sm">Location</div>
              <p className="text-gray-400 mb-2">
                26 Whites Way, Msasa<br />
                Along Mutare Road<br />
                Harare, Zimbabwe
              </p>
              <p className="text-amber-400 font-mono font-semibold">
                Mutare Road Transport Corridor
              </p>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500">
            <div>
              © {new Date().getFullYear()} KAYCHEM Pvt Ltd. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <span>Gold Processing Solutions</span>
              <span>•</span>
              <span>26 Whites Way, Msasa, Harare</span>
            </div>
          </div>
        </div>
      </footer>

      {/* PERSISTENT FLOATING CALL & WHATSAPP BUTTONS (FOR ZIMBABWE CLIENTS) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col sm:flex-row items-end sm:items-center gap-3">
        <a 
          href={`tel:${phone.replace(/\s+/g, '')}`}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm shadow-2xl shadow-amber-500/40 hover:scale-105 transition-all"
          aria-label="Call Kaychem"
        >
          <Phone className="w-5 h-5 fill-black" />
          <span className="hidden sm:inline">Call {phone}</span>
          <span className="sm:hidden font-bold">Call Us</span>
        </a>

        <a 
          href={`https://wa.me/${whatsappNumber}?text=Hello%20Kaychem,%20I%20am%20interested%20in%20your%20Gold%20Carbon%20Elution%20and%20Boiler%20Services.`}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm shadow-2xl shadow-emerald-500/50 hover:scale-105 transition-all"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-black" />
          <span className="hidden sm:inline">WhatsApp Kaychem</span>
          <span className="sm:hidden font-bold">WhatsApp</span>
        </a>
      </div>

    </div>
  );
}
