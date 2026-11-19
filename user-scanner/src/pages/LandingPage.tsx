import { 
  ArrowRight, CheckCircle2, LayoutDashboard, QrCode, 
  Store, Users, Star, 
  Sparkles, ChefHat, Receipt, BellRing, UtensilsCrossed, 
  MonitorSmartphone, ShieldCheck, Zap as ZapIcon,
  ChevronDown, BarChart3, TrendingUp,
  Menu, X, Clock, Leaf, Smartphone, Wifi, CreditCard,
  Building2, Coffee, Quote, Timer, ClipboardList,
  Globe, Tags, Filter
} from "lucide-react";
import { useState } from "react";

export function LandingPage() {
  const [activeTab, setActiveTab] = useState('admin');
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // Tab content data
  const tabs = {
    admin: {
      title: "Control Everything",
      description: "Get a bird's eye view of your entire restaurant. Manage your menu, generate QR codes, and view real-time analytics from a single dashboard.",
      image: "/landing/dashboard.jpg",
      features: ["Live Table Tracking", "Instant Bill Generation", "Menu Management"]
    },
    waiter: {
      title: "Empower Your Staff",
      description: "Waiters receive instant notifications when tables need assistance or place orders, allowing them to provide blazing fast service without manual note-taking.",
      image: "/landing/waiter.jpg",
      features: ["Real-time Alerts", "One-tap Status Updates", "Direct Order Injection"]
    },
    customer: {
      title: "Delight Your Guests",
      description: "Customers scan a QR code to access a beautiful, interactive digital menu. They can filter by dietary preferences, apply coupons, and order directly from their phone.",
      image: "/landing/dining.jpg",
      features: ["No App Download Required", "Live Cart & Checkout", "Dietary Filters"]
    }
  };

  return (
    <div className="min-h-screen bg-[#fcf8f6] font-sans overflow-x-hidden selection:bg-[#F26B3A]/20">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fcf8f6]/90 backdrop-blur-md border-b border-[#F26B3A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-10 h-10 bg-[#111827] rounded-[14px] flex items-center justify-center shadow-md">
                <Store className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold text-[#111827] tracking-tight">Smart Menu</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
              <a href="#ecosystem" onClick={(e) => scrollToSection(e, 'ecosystem')} className="text-[15px] font-semibold text-[#111827] hover:text-[#F26B3A] transition-colors">Ecosystem</a>
              <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="text-[15px] font-semibold text-[#111827] hover:text-[#F26B3A] transition-colors">How it Works</a>
              <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="text-[15px] font-semibold text-[#111827] hover:text-[#F26B3A] transition-colors">Features</a>
              <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="text-[15px] font-semibold text-[#111827] hover:text-[#F26B3A] transition-colors">Pricing</a>
              <a href="#faq" onClick={(e) => scrollToSection(e, 'faq')} className="text-[15px] font-semibold text-[#111827] hover:text-[#F26B3A] transition-colors">FAQ</a>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E7EB] text-[#111827] hover:bg-white hover:border-[#D1D5DB] hover:shadow-sm transition-all">
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E7EB] text-[#111827] hover:bg-white hover:border-[#D1D5DB] hover:shadow-sm transition-all group">
                <Users className="w-4 h-4 group-hover:text-[#F26B3A] transition-colors" />
              </button>
              {/* Mobile Menu Button */}
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E7EB] text-[#111827] bg-white hover:border-[#D1D5DB] hover:shadow-sm transition-all"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <div 
        className={`fixed inset-0 z-[60] bg-white transform transition-transform duration-300 ease-in-out flex flex-col ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center h-20 px-4 sm:px-6 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#111827] rounded-[14px] flex items-center justify-center shadow-md">
              <Store className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-[#111827] tracking-tight">Smart Menu</span>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E7EB] text-[#111827] bg-white hover:border-[#D1D5DB] hover:shadow-sm transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex flex-col flex-1 px-6 py-8 space-y-6">
          <a href="#ecosystem" onClick={(e) => scrollToSection(e, 'ecosystem')} className="text-xl sm:text-2xl font-extrabold text-[#111827] hover:text-[#F26B3A] transition-colors">Ecosystem</a>
          <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="text-xl sm:text-2xl font-extrabold text-[#111827] hover:text-[#F26B3A] transition-colors">How it Works</a>
          <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="text-xl sm:text-2xl font-extrabold text-[#111827] hover:text-[#F26B3A] transition-colors">Features</a>
          <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="text-xl sm:text-2xl font-extrabold text-[#111827] hover:text-[#F26B3A] transition-colors">Pricing</a>
          <a href="#faq" onClick={(e) => scrollToSection(e, 'faq')} className="text-xl sm:text-2xl font-extrabold text-[#111827] hover:text-[#F26B3A] transition-colors">FAQ</a>
        </div>
        
        <div className="p-6 border-t border-[#E5E7EB] mb-8">
          <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="w-full flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-white bg-[#F26B3A] hover:bg-[#e05625] transition-colors">
            Start Free Trial
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <main className="pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-5 lg:text-left z-10 relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F26B3A]/10 border border-[#F26B3A]/20 text-[#F26B3A] text-sm font-bold mb-6 hover:bg-[#F26B3A]/20 transition-colors cursor-pointer">
                <Sparkles className="w-4 h-4" />
                <span>Smart Menu 2.0 is now live</span>
              </div>
              <h1 className="text-4xl tracking-tight font-bold text-[#111827] sm:text-5xl md:text-6xl lg:text-[64px] lg:leading-[1.05] mb-6 font-['Plus_Jakarta_Sans',sans-serif]">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#F26B3A] to-[#F26B3A] pb-1">Smart Menu</span>
                <span className="block mt-1">system for real-time dining</span>
              </h1>
              
              <p className="mt-6 text-base text-[#4B5563] sm:text-lg md:text-xl lg:text-[17px] leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                Digitize your restaurant with an integrated admin panel, real-time waiter tracking, and seamless QR-based ordering — all without taking manual orders.
              </p>
              
              <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
                <div className="rounded-full shadow-lg shadow-[#F26B3A]/25 relative group cursor-pointer hover:scale-105 transition-transform">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#F26B3A] rounded-full blur opacity-40 group-hover:opacity-60 transition duration-200"></div>
                  <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="relative w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-semibold rounded-full text-white bg-gradient-to-r from-[#a268f7] via-[#f07449] to-[#F26B3A] hover:brightness-110 transition-all md:py-4 md:text-lg md:px-10 gap-2">
                    <ArrowRight className="w-5 h-5" />
                    Start for free
                  </a>
                </div>
                <div className="mt-3 sm:mt-0">
                  <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="w-full flex items-center justify-center px-8 py-4 border border-[#D1D5DB] text-base font-semibold rounded-full text-[#111827] bg-transparent hover:bg-white hover:border-[#9CA3AF] transition-colors md:py-4 md:text-lg md:px-10 hover:shadow-sm">
                    See How It Works
                  </a>
                </div>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 text-[12px] font-bold text-[#4B5563]">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-[#9CA3AF]" />
                  31-day free trial
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-[#9CA3AF]" />
                  No credit card required
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-[#9CA3AF]" />
                  Cancel anytime
                </div>
              </div>
            </div>

            {/* Right Visual Composition */}
            <div className="mt-16 lg:mt-0 lg:col-span-7 relative h-[540px] sm:h-[620px] hidden md:block w-full ml-auto">
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-[#F26B3A]/15 via-transparent to-[#8B5CF6]/15 blur-3xl pointer-events-none" />

              {/* Phone: guest QR menu */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[270px] bg-[#111827] rounded-[36px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] border-[8px] border-[#111827] overflow-hidden z-20">
                <div className="bg-[#fcf8f6] rounded-[28px] overflow-hidden h-[460px] flex flex-col">
                  <div className="px-4 pt-3 pb-2 bg-white border-b border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-[#6B7280]">Table 4 · QR Menu</span>
                      <span className="text-[10px] font-bold text-[#F26B3A]">Live</span>
                    </div>
                    <p className="text-sm font-extrabold text-[#111827]">Smart Menu Kitchen</p>
                    <div className="mt-2 h-8 rounded-xl bg-gray-100 flex items-center px-3 text-[11px] text-[#9CA3AF] font-semibold">Search dishes...</div>
                  </div>
                  <div className="flex-1 p-3 space-y-3 overflow-hidden">
                    {[
                      { img: "/landing/food-bowl.jpg", name: "Garden Bowl", price: "$12" },
                      { img: "/landing/pizza.jpg", name: "Wood-fired Pizza", price: "$16" },
                      { img: "/landing/pasta.jpg", name: "Truffle Pasta", price: "$18" },
                    ].map((dish) => (
                      <div key={dish.name} className="flex gap-3 bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
                        <img src={dish.img} alt={dish.name} className="w-14 h-14 rounded-xl object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#111827] truncate">{dish.name}</p>
                          <p className="text-[10px] text-[#6B7280]">Veg · Popular</p>
                          <p className="text-xs font-extrabold text-[#F26B3A] mt-0.5">{dish.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mx-3 mb-3 rounded-2xl bg-[#111827] text-white px-4 py-3 flex items-center justify-between">
                    <span className="text-xs font-bold">2 items in cart</span>
                    <span className="text-xs font-extrabold text-[#F26B3A]">$28 →</span>
                  </div>
                </div>
              </div>

              {/* Scan QR card */}
              <div className="absolute top-[10%] left-[2%] w-[150px] bg-white rounded-3xl shadow-xl border border-gray-100 p-3 z-30 hover:-translate-y-1 transition-transform">
                <div className="w-full aspect-square rounded-2xl bg-[#111827] flex items-center justify-center mb-2">
                  <QrCode className="w-16 h-16 text-white" />
                </div>
                <p className="text-[11px] font-extrabold text-[#111827] text-center">Scan table QR</p>
                <p className="text-[9px] text-[#6B7280] text-center font-semibold">No app needed</p>
              </div>

              {/* Dining photo */}
              <div className="absolute top-[6%] right-[4%] w-[148px] h-[96px] bg-white rounded-[22px] shadow-xl border-4 border-white overflow-hidden z-10 hover:scale-105 transition-transform">
                <img src="/landing/dining.jpg" alt="Guests dining with digital menu" className="w-full h-full object-cover" />
              </div>

              {/* Rating */}
              <div className="absolute top-[26%] right-[0%] bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-3 border border-gray-100 z-30">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F26B3A] flex items-center justify-center shadow-md shadow-[#F26B3A]/30">
                  <Star className="w-3 h-3 text-white fill-current" />
                </div>
                <div>
                  <span className="text-sm font-extrabold text-[#111827]">5.0 / 5.0</span>
                  <p className="text-[9px] font-bold text-[#9CA3AF] tracking-wide">#1 Rated · 6,000+ Reviews</p>
                </div>
              </div>

              {/* Restaurant floor */}
              <div className="absolute bottom-[18%] right-[2%] w-[140px] h-[88px] bg-white rounded-[22px] shadow-xl border-4 border-white overflow-hidden z-10 hover:-rotate-2 hover:scale-105 transition-all">
                <img src="/landing/restaurant.jpg" alt="Restaurant floor" className="w-full h-full object-cover" />
              </div>

              {/* Waiter alert — outside overflow so it is not clipped */}
              <div className="absolute bottom-[12%] left-[0%] w-[230px] bg-white rounded-3xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] p-4 border border-[#F3F4F6] z-30 hover:-translate-y-1 transition-transform">
                <div className="flex items-center gap-3 mb-2">
                  <img src="/landing/waiter.jpg" alt="Waiter" className="w-9 h-9 rounded-full object-cover border border-gray-100" />
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-[#111827]">Waiter Joe</span>
                    <span className="text-[10px] font-bold text-white bg-gradient-to-r from-[#F26B3A] to-orange-400 px-2 py-0.5 rounded-full">Table 4</span>
                  </div>
                </div>
                <p className="text-[13px] text-[#111827] font-semibold leading-snug">New QR order: Pizza + Garden Bowl</p>
              </div>

              {/* Live admin chip */}
              <div className="absolute top-[48%] left-[2%] bg-[#111827] text-white rounded-2xl px-3 py-2 shadow-xl z-30 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-[10px] font-bold">8 live tickets</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Promotional Banner & Logos */}
      <div className="bg-[#fcf8f6] py-8 border-b border-[#E5E7EB]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-2 mb-8 sm:mb-12 text-[11px] sm:text-[13px] font-bold text-[#111827] bg-white px-4 py-3 sm:py-2 rounded-2xl sm:rounded-full shadow-sm border border-gray-100 text-center sm:text-left leading-snug">
              <Sparkles className="w-4 h-4 text-[#F26B3A] hidden sm:block flex-shrink-0" />
              <span>Enjoy 50% off premium features for first 3 months<span className="hidden sm:inline"> — 21 days remaining</span></span>
              <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="flex items-center justify-center text-[#8B5CF6] hover:text-[#F26B3A] transition-colors mt-1 sm:mt-0 sm:ml-2 group bg-[#8B5CF6]/10 sm:bg-transparent px-3 py-1 sm:p-0 rounded-full sm:rounded-none">
                <ArrowRight className="w-3.5 h-3.5 mr-1.5 group-hover:translate-x-1 transition-transform hidden sm:block" />
                Start 14 days trial
              </a>
            </div>
            
            <div className="w-full flex flex-wrap justify-center lg:justify-between items-center gap-8 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2 font-bold text-xl tracking-tighter text-[#111827] hover:scale-110 transition-transform cursor-pointer">
                <div className="w-6 h-6 rounded-full border-[3px] border-[#F26B3A] flex items-center justify-center">
                   <div className="w-2 h-2 bg-[#F26B3A] rounded-full" />
                </div>
                SHELLS
              </div>
              <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-[#111827] hover:scale-110 transition-transform cursor-pointer">
                <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[18px] border-l-transparent border-r-transparent border-b-[#8B5CF6] transform rotate-90" />
                SmartFinder
              </div>
              <div className="flex items-center gap-2 font-black text-xl tracking-tighter text-[#111827] italic hover:scale-110 transition-transform cursor-pointer">
                <ZapIcon className="w-6 h-6 fill-[#F59E0B] text-[#F59E0B]" />
                Zoomerr
              </div>
              <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-[#111827] hover:scale-110 transition-transform cursor-pointer">
                <div className="flex">
                  <div className="w-2 h-6 bg-[#10B981] rounded-l-sm" />
                  <div className="w-3 h-6 border-y-2 border-r-2 border-[#10B981] rounded-r-sm" />
                </div>
                kontrastr
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Stats Section */}
      <section className="py-16 bg-white border-b border-[#E5E7EB]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            <div className="text-center group cursor-pointer">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-[#F26B3A]/10 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-[#F26B3A] group-hover:scale-110 transition-all duration-300">
                <Store className="w-5 h-5 sm:w-6 sm:h-6 text-[#F26B3A] group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-3xl sm:text-4xl font-black text-[#111827] mb-1">500+</h4>
              <p className="text-xs sm:text-sm font-semibold text-[#6B7280]">Restaurants Active</p>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-[#8B5CF6]/10 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-[#8B5CF6] group-hover:scale-110 transition-all duration-300">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#8B5CF6] group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-3xl sm:text-4xl font-black text-[#111827] mb-1">2M+</h4>
              <p className="text-xs sm:text-sm font-semibold text-[#6B7280]">Happy Diners</p>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-[#10B981]/10 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-[#10B981] group-hover:scale-110 transition-all duration-300">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#10B981] group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-3xl sm:text-4xl font-black text-[#111827] mb-1">15m</h4>
              <p className="text-xs sm:text-sm font-semibold text-[#6B7280]">Saved per table</p>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-[#F59E0B]/10 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-[#F59E0B] group-hover:scale-110 transition-all duration-300">
                <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-[#F59E0B] group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-3xl sm:text-4xl font-black text-[#111827] mb-1">30%</h4>
              <p className="text-xs sm:text-sm font-semibold text-[#6B7280]">Revenue Increase</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section id="ecosystem" className="py-24 bg-[#fdfaf8] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#F26B3A] font-bold tracking-wide uppercase text-sm mb-3">Ecosystem</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 sm:mb-6 tracking-tight">Three apps. One live dining floor.</h3>
            <p className="text-lg text-[#6B7280]">
              Smart Menu connects the owner dashboard, waiter handhelds, and the guest QR menu so every table, ticket, and bill stays in sync — without paper pads or shouting across the kitchen.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#F26B3A]/20 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-[#F26B3A]/10 text-[#F26B3A] flex items-center justify-center mb-6 group-hover:bg-[#F26B3A] group-hover:text-white transition-colors">
                <LayoutDashboard className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-extrabold text-[#111827] mb-3">Admin command center</h4>
              <p className="text-[#4B5563] leading-relaxed mb-6">
                Owners see occupancy, live tickets, menu stock, staff roles, and table QR codes from one screen. Pause an item when it sells out, reprint a table QR, or close a bill without leaving the floor map.
              </p>
              <ul className="space-y-3 text-sm font-semibold text-[#111827]">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#F26B3A] mt-0.5 flex-shrink-0" /> Real-time table occupancy and ticket timers</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#F26B3A] mt-0.5 flex-shrink-0" /> Menu, prices, and 86-lists updated instantly</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#F26B3A] mt-0.5 flex-shrink-0" /> Role-based access for managers vs owners</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#3B82F6]/20 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center mb-6 group-hover:bg-[#3B82F6] group-hover:text-white transition-colors">
                <BellRing className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-extrabold text-[#111827] mb-3">Waiter handheld</h4>
              <p className="text-[#4B5563] leading-relaxed mb-6">
                Servers get a ping the moment a guest orders, requests water, or asks for the bill. They tap ticket states from pending to served, and can still inject a verbal add-on into the same digital cart.
              </p>
              <ul className="space-y-3 text-sm font-semibold text-[#111827]">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 flex-shrink-0" /> Instant alerts for new orders and service calls</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 flex-shrink-0" /> One-tap pending → preparing → served</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#3B82F6] mt-0.5 flex-shrink-0" /> Verbal items land on the same table cart</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#EC4899]/20 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-[#EC4899]/10 text-[#EC4899] flex items-center justify-center mb-6 group-hover:bg-[#EC4899] group-hover:text-white transition-colors">
                <QrCode className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-extrabold text-[#111827] mb-3">Guest QR web menu</h4>
              <p className="text-[#4B5563] leading-relaxed mb-6">
                Diners scan the table code and open a fast mobile site — no app store, no account required. They browse photos, filter for dietary needs, apply coupons, and send the order straight to the kitchen.
              </p>
              <ul className="space-y-3 text-sm font-semibold text-[#111827]">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#EC4899] mt-0.5 flex-shrink-0" /> Camera scan opens the menu in seconds</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#EC4899] mt-0.5 flex-shrink-0" /> Live cart, modifiers, and coupon codes</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#EC4899] mt-0.5 flex-shrink-0" /> Call waiter or request bill from the phone</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive "How it Works" Section */}
      <section id="how-it-works" className="py-24 bg-[#fdfaf8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#F26B3A] font-bold tracking-wide uppercase text-sm mb-3">How it Works</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 sm:mb-6 tracking-tight">One platform for your entire restaurant</h3>
            <p className="text-lg text-[#6B7280]">
              Click below to explore how Smart Menu powers every aspect of your dining experience in real-time.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(tabs).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-xs sm:text-sm md:text-base transition-all duration-300 border ${
                  activeTab === key
                    ? "bg-[#111827] text-white border-[#111827] shadow-lg shadow-[#111827]/20 scale-105"
                    : "bg-white text-[#4B5563] border-[#E5E7EB] hover:border-[#D1D5DB] hover:bg-gray-50"
                }`}
              >
                {key === 'admin' ? 'Admin App' : key === 'waiter' ? 'Waiter App' : 'Customer QR Web'}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl sm:rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden transform transition-all duration-500 ease-in-out">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-20 flex flex-col justify-center">
                <div className={`w-14 h-14 rounded-2xl mb-8 flex items-center justify-center transition-colors duration-500 ${
                  activeTab === 'admin' ? 'bg-[#F26B3A]/10 text-[#F26B3A]' : 
                  activeTab === 'waiter' ? 'bg-[#3B82F6]/10 text-[#3B82F6]' : 'bg-[#EC4899]/10 text-[#EC4899]'
                }`}>
                  {activeTab === 'admin' && <LayoutDashboard className="w-7 h-7" />}
                  {activeTab === 'waiter' && <BellRing className="w-7 h-7" />}
                  {activeTab === 'customer' && <QrCode className="w-7 h-7" />}
                </div>
                <h4 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mb-4 sm:mb-6 animate-slide-up" key={`${activeTab}-title`}>
                  {(tabs as any)[activeTab].title}
                </h4>
                <p className="text-lg text-[#4B5563] mb-8 leading-relaxed animate-slide-up" style={{animationDelay: '100ms'}} key={`${activeTab}-desc`}>
                  {(tabs as any)[activeTab].description}
                </p>
                <ul className="space-y-4 animate-slide-up" style={{animationDelay: '200ms'}} key={`${activeTab}-features`}>
                  {(tabs as any)[activeTab].features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-3 text-base font-bold text-[#111827]">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${
                        activeTab === 'admin' ? 'bg-[#F26B3A]' : 
                        activeTab === 'waiter' ? 'bg-[#3B82F6]' : 'bg-[#EC4899]'
                      }`}>
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-[280px] sm:h-[420px] lg:h-auto lg:min-h-[480px] bg-[#111827] overflow-hidden group">
                <img 
                  key={`${activeTab}-img`}
                  src={(tabs as any)[activeTab].image} 
                  alt={activeTab === 'admin' ? 'Admin dashboard' : activeTab === 'waiter' ? 'Waiter taking orders' : 'Guests dining with QR menu'}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 transform transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                {activeTab === 'admin' && (
                  <div className="absolute inset-4 sm:inset-8 flex flex-col justify-end gap-3">
                    <div className="bg-white/95 backdrop-blur rounded-2xl p-4 shadow-xl">
                      <p className="text-[11px] font-bold text-[#F26B3A] mb-2">ADMIN · LIVE FLOOR</p>
                      <div className="grid grid-cols-3 gap-2">
                        {['T1 Seated', 'T4 Ordering', 'T7 Bill'].map((t) => (
                          <div key={t} className="rounded-xl bg-[#fcf8f6] px-2 py-3 text-center">
                            <p className="text-[10px] font-extrabold text-[#111827]">{t}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <img src="/landing/phone-qr.jpg" alt="Checkout on phone" className="w-28 h-20 object-cover rounded-2xl border-4 border-white shadow-lg self-end" />
                  </div>
                )}

                {activeTab === 'waiter' && (
                  <div className="absolute inset-4 sm:inset-8 flex flex-col justify-end gap-3">
                    <div className="bg-white rounded-2xl p-4 shadow-xl max-w-sm">
                      <div className="flex items-center gap-3 mb-3">
                        <img src="/landing/waiter.jpg" alt="Waiter" className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="text-sm font-extrabold text-[#111827]">Table 4 · New ticket</p>
                          <p className="text-[11px] text-[#6B7280]">Pizza, Garden Bowl · now</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-[10px] font-bold bg-[#3B82F6]/10 text-[#3B82F6] px-2 py-1 rounded-full">Pending</span>
                        <span className="text-[10px] font-bold bg-gray-100 text-[#6B7280] px-2 py-1 rounded-full">Preparing</span>
                        <span className="text-[10px] font-bold bg-gray-100 text-[#6B7280] px-2 py-1 rounded-full">Served</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'customer' && (
                  <div className="absolute inset-4 sm:inset-8 flex items-end justify-between gap-3">
                    <div className="flex gap-2">
                      <img src="/landing/food-bowl.jpg" alt="Garden bowl" className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-white shadow-lg" />
                      <img src="/landing/pizza.jpg" alt="Pizza" className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-white shadow-lg mt-4" />
                    </div>
                    <div className="bg-white rounded-2xl p-3 shadow-xl w-40">
                      <div className="flex items-center gap-2 mb-2">
                        <QrCode className="w-8 h-8 text-[#111827]" />
                        <p className="text-[11px] font-extrabold text-[#111827]">Scan & order</p>
                      </div>
                      <p className="text-[10px] text-[#6B7280] font-medium">Cart · 2 items · $28</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Deep Dive 1: Admin */}
      <section id="features" className="py-24 bg-white overflow-hidden border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative group cursor-pointer">
              <div className="relative rounded-3xl shadow-2xl bg-white border border-[#E5E7EB] overflow-hidden p-2 z-20 transform transition-transform duration-500 group-hover:rotate-1">
                <img src="/landing/dashboard.jpg" alt="Admin Dashboard" className="rounded-2xl w-full h-[250px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-[#F26B3A]/20 to-[#8B5CF6]/20 blur-3xl z-10 rounded-full group-hover:bg-[#F26B3A]/30 transition-colors duration-500"></div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="w-12 h-12 rounded-xl bg-[#F26B3A]/10 flex items-center justify-center mb-6">
                <MonitorSmartphone className="w-6 h-6 text-[#F26B3A]" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mb-4 sm:mb-6 tracking-tight">Complete restaurant command center</h3>
              <p className="text-lg text-[#6B7280] mb-8">
                Our React Native Admin application gives managers and owners a bird's eye view of the entire operation. Track table occupancies in real-time, instantly update menu availability, and securely manage your staff roles.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-[#fcf8f6] transition-colors border border-transparent hover:border-[#F26B3A]/10 cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
                    <QrCode className="w-5 h-5 text-[#8B5CF6]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827]">Table QR Generation</h5>
                    <p className="text-sm text-[#4B5563]">Generate, track, and print unique QR codes for every table instantly.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-[#fcf8f6] transition-colors border border-transparent hover:border-[#F26B3A]/10 cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
                    <Receipt className="w-5 h-5 text-[#8B5CF6]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827]">Seamless Billing</h5>
                    <p className="text-sm text-[#4B5563]">Complete orders and process table payments directly from the dashboard.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Deep Dive 2: Waiter */}
      <section className="py-24 bg-[#fdfaf8] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center flex flex-col-reverse lg:flex-row">
            <div className="mt-12 lg:mt-0 lg:order-1 order-2">
              <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center mb-6">
                <ChefHat className="w-6 h-6 text-[#3B82F6]" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mb-4 sm:mb-6 tracking-tight">Supercharge your serving staff</h3>
              <p className="text-lg text-[#6B7280] mb-8">
                The Waiter view ensures no table is left waiting. Staff get real-time notifications when a table needs assistance, requests the bill, or places a new order through the QR menu.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-white transition-colors border border-transparent hover:border-gray-200 hover:shadow-sm cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827]">Order State Management</h5>
                    <p className="text-sm text-[#4B5563]">Move items from 'Pending' to 'Preparing' to 'Served' with single taps.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-white transition-colors border border-transparent hover:border-gray-200 hover:shadow-sm cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
                    <UtensilsCrossed className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827]">Direct Order Injection</h5>
                    <p className="text-sm text-[#4B5563]">Waiters can quickly add verbal orders to an existing digital cart.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative lg:order-2 order-1 group cursor-pointer">
              <div className="relative rounded-3xl shadow-2xl bg-white border border-[#E5E7EB] overflow-hidden p-2 z-20 transform transition-transform duration-500 group-hover:-rotate-1">
                <img src="/landing/waiter.jpg" alt="Waiter App" className="rounded-2xl w-full h-[250px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-[#3B82F6]/20 to-[#10B981]/20 blur-3xl z-10 rounded-full group-hover:bg-[#3B82F6]/30 transition-colors duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Deep Dive 3: Customer QR */}
      <section className="py-24 bg-white overflow-hidden border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative group cursor-pointer">
              <div className="relative rounded-3xl shadow-2xl bg-white border border-[#E5E7EB] overflow-hidden p-2 z-20 transform transition-transform duration-500 group-hover:rotate-1">
                <img src="/landing/dining.jpg" alt="Guest QR menu" className="rounded-2xl w-full h-[250px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-[#EC4899]/20 to-[#8B5CF6]/20 blur-3xl z-10 rounded-full group-hover:bg-[#EC4899]/30 transition-colors duration-500"></div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="w-12 h-12 rounded-xl bg-[#EC4899]/10 flex items-center justify-center mb-6">
                <Smartphone className="w-6 h-6 text-[#EC4899]" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mb-4 sm:mb-6 tracking-tight">A menu guests actually enjoy using</h3>
              <p className="text-lg text-[#6B7280] mb-8">
                The QR experience is built for hungry people at a noisy table — large photos, clear prices, dietary filters, and a cart that stays with the table until they check out. No PDF scans, no waiting for a printed menu, no “we’re out of that” after they have already decided.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-[#fcf8f6] transition-colors border border-transparent hover:border-[#EC4899]/10 cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
                    <Filter className="w-5 h-5 text-[#EC4899]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827]">Dietary filters that work</h5>
                    <p className="text-sm text-[#4B5563]">Guests can hide dishes that are not veg, vegan, gluten-free, or nut-safe so the whole table can browse without asking the waiter ten times.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-[#fcf8f6] transition-colors border border-transparent hover:border-[#EC4899]/10 cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
                    <Tags className="w-5 h-5 text-[#EC4899]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827]">Coupons at checkout</h5>
                    <p className="text-sm text-[#4B5563]">Run lunch offers, first-visit codes, or weekday specials. Guests apply a coupon on their phone; the admin dashboard tracks redemptions.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-[#fcf8f6] transition-colors border border-transparent hover:border-[#EC4899]/10 cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-5 h-5 text-[#EC4899]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827]">No download, any phone</h5>
                    <p className="text-sm text-[#4B5563]">The menu opens in Safari, Chrome, or any camera QR reader. Tourists and regulars get the same fast web app without installing anything.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guest journey */}
      <section id="journey" className="py-24 bg-[#fdfaf8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#F26B3A] font-bold tracking-wide uppercase text-sm mb-3">From scan to served</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 sm:mb-6 tracking-tight">What a table actually looks like</h3>
            <p className="text-lg text-[#6B7280]">
              Smart Menu is not a static PDF. It is the full path from sitting down to paying — with the kitchen, waiter, and manager seeing the same ticket in real time.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { step: "01", icon: QrCode, title: "Scan the table", body: "Each table has its own QR. The guest lands on that table’s session so orders never mix with Table 12 next door." },
              { step: "02", icon: ClipboardList, title: "Browse & filter", body: "Photos, prices, spice levels, and dietary tags. Sold-out dishes disappear the moment the kitchen 86s them." },
              { step: "03", icon: Receipt, title: "Cart & send", body: "The table shares one cart. They send starters first, then mains — each round appears as a live ticket for staff." },
              { step: "04", icon: BellRing, title: "Staff notified", body: "Waiters get an alert, update status as food leaves the pass, and can add a verbal extra without a second notepad." },
              { step: "05", icon: CreditCard, title: "Bill & close", body: "Guests request the bill from the phone. Managers close the table from the dashboard when payment is complete." }
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-3xl p-6 border border-gray-100 hover:border-[#F26B3A]/20 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#F26B3A]/10 text-[#F26B3A] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-black tracking-widest text-[#9CA3AF]">{item.step}</span>
                </div>
                <h4 className="font-extrabold text-[#111827] mb-2">{item.title}</h4>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Venues */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#F26B3A] font-bold tracking-wide uppercase text-sm mb-3">Who it is for</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 sm:mb-6 tracking-tight">Built for busy floors, not just cafés</h3>
            <p className="text-lg text-[#6B7280]">
              Whether you run ten tables or a hotel all-day dining room, the same ecosystem scales: unique QRs per table, unlimited staff on Pro, and a guest menu that does not require training.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-8 rounded-3xl bg-[#fcf8f6] border border-transparent hover:border-[#F26B3A]/15 hover:bg-white hover:shadow-lg transition-all">
              <Coffee className="w-8 h-8 text-[#F26B3A] mb-5" />
              <h4 className="text-lg font-extrabold text-[#111827] mb-2">Cafés & bakeries</h4>
              <p className="text-sm text-[#4B5563] leading-relaxed">Skip the queue at the counter. Guests order pastries and coffee from the table while you keep a short staff list on the Basic plan.</p>
            </div>
            <div className="p-8 rounded-3xl bg-[#fcf8f6] border border-transparent hover:border-[#F26B3A]/15 hover:bg-white hover:shadow-lg transition-all">
              <UtensilsCrossed className="w-8 h-8 text-[#F26B3A] mb-5" />
              <h4 className="text-lg font-extrabold text-[#111827] mb-2">Casual restaurants</h4>
              <p className="text-sm text-[#4B5563] leading-relaxed">Peak hours used to mean lost tickets. Live orders and waiter alerts cut the 15 minutes guests typically wait just to place food.</p>
            </div>
            <div className="p-8 rounded-3xl bg-[#fcf8f6] border border-transparent hover:border-[#F26B3A]/15 hover:bg-white hover:shadow-lg transition-all">
              <Building2 className="w-8 h-8 text-[#F26B3A] mb-5" />
              <h4 className="text-lg font-extrabold text-[#111827] mb-2">Hotels & room service</h4>
              <p className="text-sm text-[#4B5563] leading-relaxed">Print QRs for in-room dining or poolside. The same admin tools track occupancy-style table sessions and close bills from one desk.</p>
            </div>
            <div className="p-8 rounded-3xl bg-[#fcf8f6] border border-transparent hover:border-[#F26B3A]/15 hover:bg-white hover:shadow-lg transition-all">
              <Star className="w-8 h-8 text-[#F26B3A] mb-5" />
              <h4 className="text-lg font-extrabold text-[#111827] mb-2">Fine dining & bars</h4>
              <p className="text-sm text-[#4B5563] leading-relaxed">Keep the human service. Guests still call the waiter from the phone; staff inject wine or specials into the digital cart so the kitchen never misses a course.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Operations detail */}
      <section className="py-24 bg-[#fdfaf8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-start">
            <div>
              <h2 className="text-[#F26B3A] font-bold tracking-wide uppercase text-sm mb-3">Operations</h2>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] mb-6 tracking-tight">What you stop doing on day one</h3>
              <p className="text-lg text-[#6B7280] mb-10">
                Most restaurants do not need another printer — they need fewer mistakes between the guest, the pad, and the pass. Smart Menu removes the translation layer.
              </p>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    <Timer className="w-6 h-6 text-[#F26B3A]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827] mb-1">Faster table turns</h5>
                    <p className="text-sm text-[#4B5563] leading-relaxed">Ordering starts as soon as guests sit. Combined with live bill requests, venues report about 15 minutes saved per table and up to 30% more covers on busy nights.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    <Leaf className="w-6 h-6 text-[#10B981]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827] mb-1">Menus that stay current</h5>
                    <p className="text-sm text-[#4B5563] leading-relaxed">Change a price or hide a dish from the admin app. Every QR on the floor updates immediately — no reprinting laminated cards or arguing over last week’s specials.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    <Wifi className="w-6 h-6 text-[#8B5CF6]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827] mb-1">Phones you already own</h5>
                    <p className="text-sm text-[#4B5563] leading-relaxed">Admin and waiter apps run on modern iOS and Android. Guests use their own cameras. You do not buy kiosks, scanners, or a new POS just to digitize the menu.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-6 h-6 text-[#3B82F6]" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#111827] mb-1">Staff you can trust with roles</h5>
                    <p className="text-sm text-[#4B5563] leading-relaxed">Give waiters the floor view and keep billing, menu edits, and QR generation for managers. Enterprise adds multi-location and API hooks when you outgrow a single kitchen.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 space-y-4">
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <Clock className="w-8 h-8 text-[#F26B3A] mb-4" />
                <h4 className="text-xl font-extrabold text-[#111827] mb-3">Live in under 30 minutes</h4>
                <p className="text-[#4B5563] leading-relaxed mb-6">
                  Add dishes and photos, generate a QR per table, invite two staff accounts, and take the first order. The 31-day trial needs no card. Cancel anytime if it is not a fit.
                </p>
                <ul className="space-y-3 text-sm font-semibold text-[#111827]">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#F26B3A]" /> Upload menu items and categories</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#F26B3A]" /> Print or display unique table QRs</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#F26B3A]" /> Train staff on three ticket states</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#F26B3A]" /> Open the floor and watch live status</li>
                </ul>
              </div>
              <div className="bg-[#111827] rounded-3xl p-8 text-white">
                <h4 className="text-xl font-extrabold mb-3">What guests still need from you</h4>
                <p className="text-gray-300 leading-relaxed text-sm">
                  Hospitality stays human. Smart Menu handles the ticket; your team still greets the table, recommends a dish, and runs food. Guests can ping “need water” so servers spend time on service, not transcribing orders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#F26B3A] font-bold tracking-wide uppercase text-sm mb-3">Stories from the floor</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 sm:mb-6 tracking-tight">Why teams keep Smart Menu after the trial</h3>
            <p className="text-lg text-[#6B7280]">
              Owners care about revenue and control. Waiters care about fewer mistakes. Guests care that the menu is readable and the food arrives as ordered.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#fcf8f6] rounded-3xl p-8 border border-gray-100">
              <Quote className="w-8 h-8 text-[#F26B3A] mb-6" />
              <p className="text-[#111827] font-medium leading-relaxed mb-6">
                “Saturday lunch used to be chaos — three pads, one missed vegan note, and a table waiting 20 minutes just to order. Now they scan, we cook, and I can see every ticket from the back office.”
              </p>
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/80?img=32" alt="Ananya" className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-[#111827] text-sm">Ananya Rao</p>
                  <p className="text-xs text-[#6B7280]">Owner, Shells Bistro</p>
                </div>
              </div>
            </div>
            <div className="bg-[#fcf8f6] rounded-3xl p-8 border border-gray-100">
              <Quote className="w-8 h-8 text-[#8B5CF6] mb-6" />
              <p className="text-[#111827] font-medium leading-relaxed mb-6">
                “I still take wine by the glass at the table. I tap it into their cart instead of walking it to a POS. The kitchen sees it on the same ticket as the QR order. No more ‘who added the extra naan?’”
              </p>
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/80?img=12" alt="Joe" className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-[#111827] text-sm">Joe Martins</p>
                  <p className="text-xs text-[#6B7280]">Head waiter, Zoomerr Kitchen</p>
                </div>
              </div>
            </div>
            <div className="bg-[#fcf8f6] rounded-3xl p-8 border border-gray-100">
              <Quote className="w-8 h-8 text-[#10B981] mb-6" />
              <p className="text-[#111827] font-medium leading-relaxed mb-6">
                “We run two outlets. Enterprise lets us keep menus separate but still roll a coupon across both. Dedicated support actually answered when we added 40 poolside QRs in a week.”
              </p>
              <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/80?img=47" alt="Priya" className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-[#111827] text-sm">Priya Mehta</p>
                  <p className="text-xs text-[#6B7280]">F&amp;B director, hotel group</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-[#111827] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#F26B3A] font-bold tracking-wide uppercase text-sm mb-3">Transparent Pricing</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-4 sm:mb-6 tracking-tight">Scale your operations without limits</h3>
            <p className="text-lg text-gray-400">
              Choose the perfect plan for your restaurant size. No hidden fees. Cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Tier 1 */}
            <div className="bg-[#1F2937] rounded-3xl p-6 sm:p-8 border border-gray-800 flex flex-col hover:border-gray-600 transition-colors cursor-pointer group">
              <h4 className="text-xl font-bold mb-2 group-hover:text-white transition-colors text-gray-200">Basic</h4>
              <p className="text-gray-400 text-sm mb-6">Perfect for small cafes.</p>
              <div className="mb-6">
                <span className="text-3xl sm:text-4xl font-extrabold">$29</span>
                <span className="text-gray-400">/mo</span>
              </div>
              <ul className="space-y-4 flex-1 mb-8">
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-[#F26B3A]" /> Up to 10 Tables
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-[#F26B3A]" /> Digital QR Menu
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-[#F26B3A]" /> 2 Staff Accounts
                </li>
              </ul>
              <button className="w-full py-3 rounded-full border border-gray-600 hover:bg-white hover:text-black transition-colors font-semibold">Start Basic</button>
            </div>

            {/* Tier 2 */}
            <div className="bg-gradient-to-b from-[#F26B3A]/20 to-[#1F2937] rounded-3xl p-6 sm:p-8 border border-[#F26B3A] relative flex flex-col transform md:-translate-y-4 shadow-2xl shadow-[#F26B3A]/20 hover:scale-105 transition-transform cursor-pointer">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#F26B3A] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <h4 className="text-xl font-bold mb-2">Pro Restaurant</h4>
              <p className="text-gray-300 text-sm mb-6">Full feature suite for bustling venues.</p>
              <div className="mb-6">
                <span className="text-3xl sm:text-4xl font-extrabold">$89</span>
                <span className="text-gray-400">/mo</span>
              </div>
              <ul className="space-y-4 flex-1 mb-8">
                <li className="flex items-center gap-3 text-sm text-white font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#F26B3A]" /> Unlimited Tables
                </li>
                <li className="flex items-center gap-3 text-sm text-white font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#F26B3A]" /> Admin & Waiter Apps
                </li>
                <li className="flex items-center gap-3 text-sm text-white font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#F26B3A]" /> Unlimited Staff Accounts
                </li>
                <li className="flex items-center gap-3 text-sm text-white font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#F26B3A]" /> Coupon Management
                </li>
              </ul>
              <button className="w-full py-3 rounded-full bg-[#F26B3A] hover:bg-[#e05625] text-white transition-colors font-semibold shadow-lg shadow-[#F26B3A]/30">Start 14-day Free Trial</button>
            </div>

            {/* Tier 3 */}
            <div className="bg-[#1F2937] rounded-3xl p-6 sm:p-8 border border-gray-800 flex flex-col hover:border-gray-600 transition-colors cursor-pointer group">
              <h4 className="text-xl font-bold mb-2 group-hover:text-white transition-colors text-gray-200">Enterprise</h4>
              <p className="text-gray-400 text-sm mb-6">Multi-chain operations.</p>
              <div className="mb-6">
                <span className="text-3xl sm:text-4xl font-extrabold">Custom</span>
              </div>
              <ul className="space-y-4 flex-1 mb-8">
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-gray-500" /> Multi-location support
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-gray-500" /> Custom API integrations
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-gray-500" /> Dedicated Account Manager
                </li>
              </ul>
              <button className="w-full py-3 rounded-full border border-gray-600 hover:bg-white hover:text-black transition-colors font-semibold">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section id="faq" className="py-24 bg-[#fdfaf8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-[#F26B3A] font-bold tracking-wide uppercase text-sm mb-3">FAQ</h2>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#111827] mb-2 sm:mb-4 tracking-tight">Got Questions?</h2>
            <p className="text-[#6B7280]">Everything you need to know about getting started.</p>
          </div>
          
          <div className="space-y-4">
            {[
              { q: "Do I need to buy special hardware?", a: "No! The Admin App and Waiter App run seamlessly on any modern iOS or Android device. Your customers simply use their own smartphone cameras to scan the QR codes." },
              { q: "Do customers have to download an app?", a: "Not at all. Customers scan the QR code and are instantly taken to the lightning-fast web application built specifically for mobile browsers." },
              { q: "How long does setup take?", a: "You can be fully set up in less than 30 minutes. Just add your menu items, generate your QR codes, and you're ready to accept orders." },
              { q: "Is internet connectivity required?", a: "Yes, both the restaurant devices and the customer devices require an active internet connection to synchronize orders in real-time." },
              { q: "Can waiters still take verbal orders?", a: "Yes. Direct order injection lets staff add items to the same digital cart the table already opened via QR — useful for specials, off-menu requests, or guests who prefer not to tap." },
              { q: "What happens when a dish sells out?", a: "A manager 86s the item in the admin app. It disappears from every table QR immediately so guests never order something the kitchen cannot make." },
              { q: "How do table QRs stay unique?", a: "Each table gets its own code tied to that session. Orders, waiter calls, and bills stay on the correct table even when the dining room is full." },
              { q: "Which plan should I start with?", a: "Cafés with up to 10 tables usually start on Basic. Full-service rooms that need waiter apps, unlimited tables, staff, and coupons typically choose Pro. Chains and hotels should talk to us about Enterprise." }
            ].map((faq, i) => (
              <div 
                key={i} 
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer ${faqOpen === i ? 'border-[#F26B3A] shadow-md' : 'border-[#E5E7EB] hover:border-gray-300'}`}
                onClick={() => setFaqOpen(faqOpen === i ? null : i)}
              >
                <div className="p-4 sm:p-6 flex justify-between items-center">
                  <h4 className="text-lg font-bold text-[#111827]">{faq.q}</h4>
                  <ChevronDown className={`w-5 h-5 text-[#6B7280] transition-transform duration-300 ${faqOpen === i ? 'rotate-180 text-[#F26B3A]' : ''}`} />
                </div>
                <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${faqOpen === i ? 'max-h-56 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="text-[#4B5563] border-t border-gray-100 pt-4">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#111827] to-[#1F2937] relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop')] opacity-10 mix-blend-overlay object-cover w-full h-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-[#8B5CF6]/20 to-[#F26B3A]/30 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white mb-4 sm:mb-6 tracking-tight">Ready to transform your restaurant?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Join hundreds of restaurants already using Smart Menu to increase table turnover and delight their guests.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F26B3A] text-white font-bold text-base sm:text-lg hover:scale-105 transition-transform shadow-xl shadow-[#F26B3A]/20">
              Start your 14-day free trial
            </button>
            <button className="px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-base sm:text-lg hover:bg-white/20 transition-colors">
              Talk to Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B0F19] text-gray-400 py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#F26B3A] rounded-lg flex items-center justify-center">
                  <Store className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">Smart Menu</span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs mb-8">
                Modernizing dining experiences with real-time digital solutions. Elevate your service and increase revenue with zero friction.
              </p>
              
              <div className="flex gap-2">
                <input type="email" placeholder="Enter your email" className="bg-[#1F2937] border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[#F26B3A] w-full max-w-[200px]" />
                <button className="bg-[#F26B3A] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#e05625] transition-colors">Subscribe</button>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 tracking-wide">Product</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Admin App</a></li>
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Waiter Interface</a></li>
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Digital Menu</a></li>
                <li><a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-[#F26B3A] transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 tracking-wide">Resources</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors">API Documentation</a></li>
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors">Hardware Guide</a></li>
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 tracking-wide">Legal</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-[#F26B3A] transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} Smart Menu Technologies. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors cursor-pointer">Twitter</a>
              <a href="#" className="hover:text-white transition-colors cursor-pointer">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors cursor-pointer">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
