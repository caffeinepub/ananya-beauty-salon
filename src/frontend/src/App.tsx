// ✏️ UPDATE THESE: Replace with your actual contact & social details
const INSTAGRAM_HANDLE = "@ananyabeautysalon";
const INSTAGRAM_URL = "https://www.instagram.com/ananyabeautysalon";
const FACEBOOK_URL = "https://www.facebook.com/ananyabeautysalon";
const WHATSAPP_NUMBER = "919876543210";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const PHONE_DISPLAY = "+91 98765 43210";
const ADDRESS_LINE1 = "47, MG Road, Koramangala";
const ADDRESS_LINE2 = "Bengaluru, Karnataka – 560034";
const EMAIL_DISPLAY = "hello@ananyabeautysalon.in";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

/* ======================================================
   DATA
====================================================== */
const SERVICES = [
  { icon: "💅", name: "Acrylic Nails", price: "₹1,200" },
  { icon: "🪒", name: "Body Waxing", price: "₹800" },
  { icon: "👰", name: "Bridal Services", price: "₹15,000" },
  { icon: "🤩", name: "Brow Lamination", price: "₹1,500" },
  { icon: "✨", name: "Eyebrow Beautification", price: "₹500" },
  { icon: "🌿", name: "Eyebrow Shaping", price: "₹150" },
  { icon: "🧵", name: "Eyebrow Threading", price: "₹80" },
  { icon: "👁️", name: "Eyelashes", price: "₹600" },
  { icon: "💫", name: "Eyelash Extensions", price: "₹2,500" },
  { icon: "🌸", name: "Facials", price: "₹1,200" },
  { icon: "✂️", name: "Haircut", price: "₹400" },
  { icon: "💇", name: "Hair Extensions", price: "₹5,000" },
  { icon: "💈", name: "Hairstyling", price: "₹800" },
  { icon: "🧶", name: "Hair Threading", price: "₹100" },
  { icon: "💄", name: "Makeup", price: "₹2,000" },
  { icon: "🎨", name: "Makeup Services", price: "₹3,500" },
  { icon: "🤲", name: "Manicure", price: "₹600" },
  { icon: "💆", name: "Massage", price: "₹1,500" },
  { icon: "🦶", name: "Pedicure", price: "₹800" },
  { icon: "🔆", name: "Permanent Hair Removal", price: "₹3,000" },
  { icon: "🖊️", name: "Permanent Makeup", price: "₹8,000" },
  { icon: "🧴", name: "Shampoo & Conditioning", price: "₹500" },
  { icon: "🧖", name: "Skin Care", price: "₹1,800" },
  { icon: "☀️", name: "Tanning", price: "₹2,200" },
  { icon: "🪴", name: "Waxing", price: "₹400" },
];

const SERVICE_IMAGES: Record<string, string> = {
  "Acrylic Nails": "/assets/generated/svc-acrylic-nails.dim_600x400.jpg",
  "Bridal Services": "/assets/generated/svc-bridal.dim_600x400.jpg",
  Facials: "/assets/generated/svc-facial.dim_600x400.jpg",
  Haircut: "/assets/generated/svc-hairstyle.dim_600x400.jpg",
  Hairstyling: "/assets/generated/svc-hairstyling.dim_600x400.jpg",
  "Hair Extensions": "/assets/generated/svc-hair-extensions.dim_600x400.jpg",
  "Shampoo & Conditioning": "/assets/generated/svc-shampoo.dim_600x400.jpg",
  Makeup: "/assets/generated/svc-makeup.dim_600x400.jpg",
  "Makeup Services": "/assets/generated/svc-makeup-services.dim_600x400.jpg",
  "Permanent Makeup": "/assets/generated/svc-permanent-makeup.dim_600x400.jpg",
  Manicure: "/assets/generated/svc-manicure.dim_600x400.jpg",
  Pedicure: "/assets/generated/svc-pedicure.dim_600x400.jpg",
  Eyelashes: "/assets/generated/svc-eyelash.dim_600x400.jpg",
  "Eyelash Extensions":
    "/assets/generated/svc-eyelash-extensions.dim_600x400.jpg",
  "Eyebrow Threading": "/assets/generated/svc-threading.dim_600x400.jpg",
  "Eyebrow Shaping": "/assets/generated/svc-brow-shaping.dim_600x400.jpg",
  "Eyebrow Beautification":
    "/assets/generated/svc-brow-beautification.dim_600x400.jpg",
  "Hair Threading": "/assets/generated/svc-hair-threading.dim_600x400.jpg",
  "Brow Lamination": "/assets/generated/svc-brow-lamination.dim_600x400.jpg",
  "Skin Care": "/assets/generated/svc-skincare.dim_600x400.jpg",
  Massage: "/assets/generated/svc-massage.dim_600x400.jpg",
  Waxing: "/assets/generated/svc-waxing.dim_600x400.jpg",
  "Body Waxing": "/assets/generated/svc-body-waxing.dim_600x400.jpg",
  "Permanent Hair Removal":
    "/assets/generated/svc-permanent-hair-removal.dim_600x400.jpg",
  Tanning: "/assets/generated/svc-tanning.dim_600x400.jpg",
  "Hair Coloring": "/assets/generated/svc-haircolor2.dim_600x400.jpg",
};

const WORK_ITEMS = [
  {
    src: "/assets/generated/work-hair2.dim_600x600.jpg",
    label: "Hair Styling",
  },
  {
    src: "/assets/generated/work-bridal.dim_600x600.jpg",
    label: "Bridal Makeup",
  },
  { src: "/assets/generated/work-nails2.dim_600x600.jpg", label: "Nail Art" },
  {
    src: "/assets/generated/work-facial2.dim_600x600.jpg",
    label: "Facial Glow",
  },
  {
    src: "/assets/generated/work-mehndi2.dim_600x600.jpg",
    label: "Mehndi Art",
  },
  { src: "/assets/generated/work-color.dim_600x600.jpg", label: "Hair Color" },
];

const INSTA_POSTS = [
  { emoji: "💅", label: "Nail Goals" },
  { emoji: "👰", label: "Bridal Glam" },
  { emoji: "🌸", label: "Skin Care" },
  { emoji: "💄", label: "Makeup Look" },
  { emoji: "✨", label: "Brow Art" },
  { emoji: "💇", label: "Hair Magic" },
];

/* ======================================================
   PETAL / TWINKLE DATA (hardcoded — no Math.random)
====================================================== */
const PETALS = [
  { top: "8%", left: "5%", delay: "0s", dur: "6s", char: "✿" },
  { top: "15%", left: "15%", delay: "1.2s", dur: "7s", char: "❀" },
  { top: "5%", left: "30%", delay: "0.5s", dur: "5.5s", char: "✾" },
  { top: "20%", left: "50%", delay: "2s", dur: "6.5s", char: "✿" },
  { top: "10%", left: "70%", delay: "0.8s", dur: "7.5s", char: "❀" },
  { top: "18%", left: "85%", delay: "1.6s", dur: "6s", char: "✾" },
  { top: "85%", left: "10%", delay: "0.3s", dur: "5.8s", char: "✿" },
  { top: "90%", left: "45%", delay: "1.9s", dur: "7.2s", char: "❀" },
  { top: "88%", left: "75%", delay: "0.6s", dur: "6.3s", char: "✾" },
];

const STAR_POSITIONS = [
  { id: "s1", top: "25%", left: "10%", delay: "0s", dur: "3s" },
  { id: "s2", top: "40%", left: "45%", delay: "1s", dur: "2.8s" },
  { id: "s3", top: "60%", left: "25%", delay: "0.5s", dur: "3.5s" },
  { id: "s4", top: "35%", left: "78%", delay: "1.8s", dur: "2.5s" },
  { id: "s5", top: "70%", left: "60%", delay: "0.9s", dur: "3.2s" },
  { id: "s6", top: "50%", left: "88%", delay: "2.2s", dur: "2.9s" },
];

/* ======================================================
   NAV LINKS
====================================================== */
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Instagram", href: "#instagram" },
  { label: "Contact", href: "#contact" },
];

/* ======================================================
   TYPES
====================================================== */
type Service = { icon: string; name: string; price: string };

/* ======================================================
   HELPERS
====================================================== */
function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

/* ======================================================
   SVG ICONS
====================================================== */
function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

/* ======================================================
   NAVBAR
====================================================== */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_24px_rgba(139,26,60,0.15)]" : "shadow-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2 select-none"
          data-ocid="nav.link"
        >
          <img
            src="/assets/generated/logo-ananya.dim_400x400-transparent.png"
            alt="Ananya Logo"
            className="h-14 w-14 object-contain drop-shadow-md"
          />
          <span
            className="font-cormorant font-bold text-2xl tracking-wide"
            style={{ color: "#8B1A3C" }}
          >
            Ananya Beauty Salon
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-jost">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-gray-600 hover:text-raspberry transition-colors duration-200 tracking-wide font-medium"
                data-ocid="nav.link"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Book Now */}
        <button
          type="button"
          onClick={() => scrollTo("#contact")}
          className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity duration-200 shadow-soft font-jost"
          style={{ backgroundColor: "#8B1A3C" }}
          data-ocid="nav.primary_button"
        >
          Book Now
        </button>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-gray-600 hover:text-raspberry transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 pt-2"
          >
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-gray-700 hover:text-raspberry font-medium text-base tracking-wide font-jost"
                    data-ocid="nav.link"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => handleMobileNav("#contact")}
                  className="inline-flex items-center px-5 py-2 rounded-full text-white text-sm font-semibold w-full justify-center mt-1 font-jost"
                  style={{ backgroundColor: "#8B1A3C" }}
                  data-ocid="nav.primary_button"
                >
                  Book Now
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ======================================================
   HERO
====================================================== */
function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.1 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Full-bleed background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-main.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Rich dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(28,10,18,0.88) 0%, rgba(92,14,38,0.78) 50%, rgba(139,26,60,0.62) 100%)",
        }}
      />

      {/* Subtle floating petals */}
      {PETALS.map((p) => (
        <div
          key={`${p.top}-${p.left}`}
          className="petal"
          style={{
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.dur,
            color: "rgba(255,255,255,0.25)",
          }}
        >
          {p.char}
        </div>
      ))}

      {/* Subtle star twinkles */}
      {STAR_POSITIONS.map((s) => (
        <div
          key={s.id}
          className="sparkle-star"
          style={{
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
            animationDuration: s.dur,
          }}
        >
          ✦
        </div>
      ))}

      {/* Vertical EST text */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2 opacity-25"
        style={{ writingMode: "vertical-rl", letterSpacing: "0.3em" }}
      >
        <span className="text-white text-xs font-jost tracking-[0.35em] uppercase">
          Est.
        </span>
        <span className="text-white text-sm font-cormorant font-light">
          2019
        </span>
      </div>

      {/* Hero content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.p
          variants={itemVariants}
          className="text-white/50 font-jost text-xs tracking-[0.4em] uppercase mb-5"
        >
          ✦ &nbsp; Welcome &nbsp; ✦
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="font-cormorant font-bold text-6xl sm:text-7xl lg:text-8xl text-white leading-none mb-4"
          style={{ letterSpacing: "0.02em" }}
        >
          Ananya
          <br />
          <span className="font-light italic">Beauty Salon</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="font-cormorant italic text-2xl sm:text-3xl mb-6"
          style={{ color: "rgba(201,168,76,0.9)" }}
        >
          Where Beauty Meets Elegance
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-white/65 text-base sm:text-lg mb-10 font-jost font-light leading-relaxed max-w-2xl mx-auto"
        >
          Experience luxury beauty services tailored just for you. Step in,
          unwind, and let us bring out your natural radiance.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="px-9 py-3.5 rounded-full bg-white font-semibold text-base hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 font-jost"
            style={{ color: "#8B1A3C" }}
            data-ocid="hero.primary_button"
          >
            Book Appointment
          </button>
          <button
            type="button"
            onClick={() => scrollTo("#services")}
            className="px-9 py-3.5 rounded-full border-2 border-white/50 text-white font-semibold text-base hover:border-white hover:bg-white/10 transition-all duration-200 font-jost"
            data-ocid="hero.secondary_button"
          >
            View Services
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom thin divider with tagline */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-6 gap-3">
        <div className="flex items-center gap-4 w-full max-w-md px-8">
          <div className="flex-1 h-px bg-white/20" />
          <span className="text-white/30 text-[10px] font-jost tracking-[0.3em] uppercase whitespace-nowrap">
            Since 2019
          </span>
          <div className="flex-1 h-px bg-white/20" />
        </div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="w-px h-6 bg-white/30 rounded-full"
        />
      </div>
    </section>
  );
}

/* ======================================================
   SERVICES
====================================================== */
function ServicesSection({
  onSelectService,
}: {
  onSelectService: (service: Service) => void;
}) {
  const handleClick = (s: Service) => {
    onSelectService(s);
    scrollTo("#contact");
  };

  return (
    <section
      id="services"
      className="py-20"
      style={{ backgroundColor: "#FAF8F5" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs font-jost font-semibold tracking-[0.28em] uppercase mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{
              color: "#8B1A3C",
              backgroundColor: "rgba(139,26,60,0.08)",
            }}
          >
            What We Offer
          </p>
          <h2
            className="font-cormorant text-4xl sm:text-5xl font-bold mb-4 block"
            style={{ color: "#8B1A3C" }}
          >
            Our Services
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed font-jost">
            Discover our full range of luxury beauty treatments, crafted to
            pamper and transform. Click any service to book instantly.
          </p>
          <div className="mt-5 flex justify-center gap-1">
            <div
              className="w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
            />
            <div
              className="w-3 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.9)" }}
            />
            <div
              className="w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {SERVICES.map((s, i) => {
            const imgSrc = SERVICE_IMAGES[s.name];
            return (
              <motion.button
                key={s.name}
                type="button"
                onClick={() => handleClick(s)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="service-card group relative rounded-2xl overflow-hidden cursor-pointer shadow-card border border-gray-100 hover:border-raspberry/20 transition-all text-left w-full flex flex-col"
                style={{ aspectRatio: "3/4" }}
                data-ocid={`services.item.${i + 1}`}
              >
                {imgSrc ? (
                  /* Image card */
                  <>
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={imgSrc}
                        alt={s.name}
                        className="service-img w-full h-full object-cover"
                      />
                    </div>
                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0 transition-all duration-300"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(28,10,18,0.9) 0%, rgba(28,10,18,0.3) 45%, transparent 70%)",
                      }}
                    />
                    {/* Hover darkening overlay */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-300"
                      style={{ backgroundColor: "#1C0A12" }}
                    />
                  </>
                ) : (
                  /* Gradient fallback card */
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, #1C0A12 0%, #5C0E26 100%)",
                    }}
                  >
                    <span className="text-4xl">{s.icon}</span>
                  </div>
                )}

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
                  <p className="font-cormorant font-bold text-white text-base leading-tight mb-1">
                    {s.name}
                  </p>
                  <p
                    className="font-jost text-sm font-semibold"
                    style={{ color: "#C9A84C" }}
                  >
                    {s.price}
                  </p>
                  <p
                    className="font-jost text-[10px] tracking-widest uppercase mt-1 opacity-0 group-hover:opacity-70 transition-opacity duration-300"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    Tap to Book
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ======================================================
   ABOUT
====================================================== */
function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-xs font-jost font-semibold tracking-[0.28em] uppercase mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
              style={{
                color: "#8B1A3C",
                backgroundColor: "rgba(139,26,60,0.08)",
              }}
            >
              Our Story
            </p>
            <h2
              className="font-cormorant text-4xl sm:text-5xl font-bold mb-6 leading-tight"
              style={{ color: "#8B1A3C" }}
            >
              About Ananya Beauty Salon
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-4 font-jost">
              Welcome to Ananya Beauty Salon — a sanctuary where luxury meets
              artistry. Nestled in the heart of the city, we've been your
              trusted destination for expert beauty treatments that leave you
              feeling confident, radiant, and utterly pampered.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-4 font-jost">
              Our passionate team of skilled professionals combines years of
              expertise with a deep love for beauty. From bridal glam to
              everyday self-care rituals, we tailor every service to celebrate
              your unique beauty.
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-8 font-jost">
              We believe every client deserves to feel like royalty. Step
              through our doors and let us transform not just your look — but
              your entire day.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { num: "5+", label: "Years of Excellence" },
                { num: "25+", label: "Luxury Services" },
                { num: "5000+", label: "Happy Clients" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p
                    className="font-cormorant font-bold text-3xl sm:text-4xl mb-1"
                    style={{ color: "#8B1A3C" }}
                  >
                    {stat.num}
                  </p>
                  <p className="text-gray-500 text-xs font-jost leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="px-8 py-3 rounded-full text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-float font-jost"
              style={{ backgroundColor: "#8B1A3C" }}
              data-ocid="about.primary_button"
            >
              Book a Service
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-square shadow-float">
              <img
                src="/assets/generated/about-salon.dim_800x600.jpg"
                alt="Inside Ananya Beauty Salon"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(28,10,18,0.25) 0%, transparent 60%)",
                }}
              />
            </div>
            <div
              className="absolute -bottom-4 -right-4 rounded-2xl p-5 shadow-float"
              style={{ backgroundColor: "#8B1A3C" }}
            >
              <p className="font-cormorant font-bold text-2xl text-white">
                Est. 2019
              </p>
              <p className="text-white/70 text-xs font-jost">
                Trusted by thousands
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================
   GALLERY
====================================================== */
function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-20"
      style={{ backgroundColor: "#FAF8F5" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs font-jost font-semibold tracking-[0.28em] uppercase mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{
              color: "#8B1A3C",
              backgroundColor: "rgba(139,26,60,0.08)",
            }}
          >
            Our Work
          </p>
          <h2
            className="font-cormorant text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: "#8B1A3C" }}
          >
            Beautiful Transformations
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base font-jost">
            A glimpse into the stunning beauty transformations we create every
            day.
          </p>
          <div className="mt-5 flex justify-center gap-1">
            <div
              className="w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
            />
            <div
              className="w-3 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.9)" }}
            />
            <div
              className="w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {WORK_ITEMS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="gallery-tile relative rounded-2xl overflow-hidden shadow-card cursor-pointer aspect-square border-2 border-transparent"
              data-ocid={`gallery.item.${i + 1}`}
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover"
              />
              <div
                className="gallery-overlay absolute inset-0 flex items-end"
                style={{
                  background:
                    "linear-gradient(to top, rgba(28,10,18,0.8) 0%, rgba(92,14,38,0.2) 50%, transparent 100%)",
                }}
              >
                <span className="w-full text-center text-white font-cormorant font-semibold text-base pb-4 px-3 drop-shadow">
                  {item.label}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent pt-8 pb-3 px-3">
                <span className="text-white font-semibold text-sm drop-shadow font-jost">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======================================================
   INSTAGRAM
====================================================== */
function InstagramSection() {
  return (
    <section id="instagram" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p
            className="text-xs font-jost font-semibold tracking-[0.28em] uppercase mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{
              color: "#8B1A3C",
              backgroundColor: "rgba(139,26,60,0.08)",
            }}
          >
            Follow Along
          </p>
          <h2
            className="font-cormorant text-4xl sm:text-5xl font-bold mb-2"
            style={{ color: "#8B1A3C" }}
          >
            Get Inspired
          </h2>
          <p
            className="font-cormorant italic text-xl mb-1"
            style={{ color: "rgba(139,26,60,0.7)" }}
          >
            #AnanyaBeautySalon
          </p>
          <p className="text-gray-500 text-base mb-4 font-jost">
            {INSTAGRAM_HANDLE}
          </p>
          <div className="flex justify-center gap-1">
            <div
              className="w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
            />
            <div
              className="w-3 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.9)" }}
            />
            <div
              className="w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-10">
          {INSTA_POSTS.map((post, idx) => (
            <motion.a
              key={post.label}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="insta-tile aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 shadow-card border transition-colors"
              style={{
                background:
                  "linear-gradient(135deg, #1C0A12 0%, #5C0E26 60%, #8B1A3C 100%)",
                borderColor: "rgba(139,26,60,0.15)",
              }}
              data-ocid={`instagram.item.${idx + 1}`}
            >
              <span className="text-3xl sm:text-4xl">{post.emoji}</span>
              <span className="text-white/90 text-xs sm:text-sm font-semibold drop-shadow font-jost">
                {post.label}
              </span>
            </motion.a>
          ))}
        </div>

        <div className="text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-white font-semibold text-base hover:opacity-90 transition-opacity shadow-float font-jost"
            style={{ backgroundColor: "#8B1A3C" }}
            data-ocid="instagram.primary_button"
          >
            <InstagramIcon className="w-5 h-5" />
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

/* ======================================================
   CONTACT
====================================================== */
function ContactSection({
  selectedService,
  onClearService,
}: {
  selectedService: Service | null;
  onClearService: () => void;
}) {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const _messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (selectedService) {
      setForm((p) => ({
        ...p,
        message: `I'd like to book: ${selectedService.name} (${selectedService.price})`,
      }));
      setTimeout(() => {
        const nameEl = document.getElementById("contact-name");
        if (nameEl) (nameEl as HTMLInputElement).focus();
      }, 400);
    }
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    setForm({ name: "", phone: "", message: "" });
    onClearService();
    toast.success("Message sent! We'll get back to you soon. ✦");
  };

  return (
    <section
      id="contact"
      className="py-20"
      style={{ backgroundColor: "#FAF8F5" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs font-jost font-semibold tracking-[0.28em] uppercase mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{
              color: "#8B1A3C",
              backgroundColor: "rgba(139,26,60,0.08)",
            }}
          >
            Reach Out
          </p>
          <h2
            className="font-cormorant text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: "#8B1A3C" }}
          >
            Get In Touch
          </h2>
          <div className="flex justify-center gap-1">
            <div
              className="w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
            />
            <div
              className="w-3 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.9)" }}
            />
            <div
              className="w-16 h-0.5 rounded-full"
              style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 shadow-card border border-gray-100"
          >
            <h3
              className="font-cormorant text-2xl font-semibold mb-2"
              style={{ color: "#8B1A3C" }}
            >
              Send Us a Message
            </h3>

            {/* Selected service banner */}
            <AnimatePresence>
              {selectedService && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mb-5 mt-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 border"
                  style={{
                    backgroundColor: "rgba(139,26,60,0.06)",
                    borderColor: "rgba(139,26,60,0.2)",
                  }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xl shrink-0">
                      {selectedService.icon}
                    </span>
                    <div className="min-w-0">
                      <p
                        className="font-semibold text-sm truncate font-jost"
                        style={{ color: "#8B1A3C" }}
                      >
                        {selectedService.name}
                      </p>
                      <p
                        className="text-sm font-bold font-jost"
                        style={{ color: "#5C0E26" }}
                      >
                        {selectedService.price}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClearService}
                    className="text-gray-400 hover:text-gray-600 shrink-0 p-1"
                    aria-label="Clear selected service"
                    data-ocid="contact.close_button"
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form
              onSubmit={handleSubmit}
              className="mt-4 space-y-4"
              data-ocid="contact.modal"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-gray-700 mb-1 font-jost"
                >
                  Name *
                </label>
                <Input
                  id="contact-name"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  className="rounded-xl font-jost"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium text-gray-700 mb-1 font-jost"
                >
                  Phone *
                </label>
                <Input
                  id="contact-phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  required
                  className="rounded-xl font-jost"
                  data-ocid="contact.input"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-gray-700 mb-1 font-jost"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  placeholder="How can we help you?"
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="rounded-xl font-jost"
                  data-ocid="contact.textarea"
                />
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full text-white font-semibold py-3 h-auto transition-all duration-200 font-jost"
                style={{ backgroundColor: "#8B1A3C" }}
                data-ocid="contact.submit_button"
              >
                {submitting ? "Sending…" : "Send Message ✦"}
              </Button>
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-white rounded-3xl p-8 shadow-card border border-gray-100">
              <h3
                className="font-cormorant text-2xl font-semibold mb-6"
                style={{ color: "#8B1A3C" }}
              >
                Visit Us
              </h3>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">📍</span>
                  <div className="font-jost">
                    <p className="font-semibold text-gray-700">
                      {ADDRESS_LINE1}
                    </p>
                    <p>{ADDRESS_LINE2}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">📞</span>
                  <a
                    href={`tel:${PHONE_DISPLAY}`}
                    className="hover:text-raspberry transition-colors font-jost"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl">✉️</span>
                  <a
                    href={`mailto:${EMAIL_DISPLAY}`}
                    className="hover:text-raspberry transition-colors font-jost"
                  >
                    {EMAIL_DISPLAY}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <InstagramIcon
                    className="w-5 h-5 flex-shrink-0"
                    // @ts-ignore
                    style={{ color: "#8B1A3C" }}
                  />
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-raspberry transition-colors font-jost"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-3xl p-5 text-white font-semibold text-base transition-all hover:opacity-90 shadow-float font-jost"
              style={{ backgroundColor: "#25D366" }}
              data-ocid="contact.primary_button"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Chat on WhatsApp
            </a>

            <div className="bg-white rounded-3xl p-6 shadow-card border border-gray-100">
              <h4
                className="font-cormorant text-lg font-semibold mb-3"
                style={{ color: "#8B1A3C" }}
              >
                Opening Hours
              </h4>
              <div className="space-y-1 text-sm text-gray-600">
                {[
                  { days: "Monday – Friday", hours: "9:00 AM – 8:00 PM" },
                  { days: "Saturday", hours: "8:00 AM – 9:00 PM" },
                  { days: "Sunday", hours: "10:00 AM – 6:00 PM" },
                ].map((row) => (
                  <div
                    key={row.days}
                    className="flex justify-between font-jost"
                  >
                    <span>{row.days}</span>
                    <span className="font-medium" style={{ color: "#8B1A3C" }}>
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================
   FOOTER
====================================================== */
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="border-t"
      style={{
        background:
          "linear-gradient(135deg, #1C0A12 0%, #3A0E22 60%, #5C0E26 100%)",
        borderColor: "rgba(139,26,60,0.2)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <img
                src="/assets/generated/logo-ananya.dim_400x400-transparent.png"
                alt="Ananya Logo"
                className="h-8 w-8 object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
              <h3 className="font-cormorant font-bold text-2xl text-white">
                Ananya Beauty Salon
              </h3>
            </div>
            <p
              className="font-cormorant italic text-sm mb-4"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Where Beauty Meets Elegance
            </p>
            <p
              className="text-sm leading-relaxed mb-2 font-jost"
              style={{ color: "rgba(201,168,76,0.6)" }}
            >
              {ADDRESS_LINE1}
              <br />
              {ADDRESS_LINE2}
            </p>
            <p
              className="text-sm font-jost"
              style={{ color: "rgba(201,168,76,0.6)" }}
            >
              {PHONE_DISPLAY}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-cormorant font-semibold text-white text-lg mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(l.href)}
                    className="text-sm transition-colors font-jost"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "#C9A84C";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.color =
                        "rgba(255,255,255,0.45)";
                    }}
                    data-ocid="footer.link"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-cormorant font-semibold text-white text-lg mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4 mb-6">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:bg-raspberry hover:border-raspberry hover:text-white transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                aria-label="Instagram"
                data-ocid="footer.link"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:bg-green-500 hover:text-white hover:border-green-500 transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                aria-label="WhatsApp"
                data-ocid="footer.link"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                aria-label="Facebook"
                data-ocid="footer.link"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
            <div
              className="p-4 rounded-2xl border"
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                borderColor: "rgba(255,255,255,0.08)",
              }}
            >
              <p
                className="text-xs leading-relaxed font-jost"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                Book an appointment today and experience the luxury of Ananya
                Beauty Salon.
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="my-8 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(201,168,76,0.4), transparent)",
          }}
        />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs font-jost"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            © {year} Ananya Beauty Salon. All Rights Reserved.
          </p>
          <p
            className="text-xs font-jost"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline transition-colors"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ======================================================
   FLOATING WHATSAPP BUTTON
====================================================== */
function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Book Appointment on WhatsApp"
      data-ocid="whatsapp.primary_button"
    >
      <WhatsAppIcon className="w-7 h-7 text-white" />
      <span className="tooltip">Book Appointment</span>
    </a>
  );
}

/* ======================================================
   APP
====================================================== */
export default function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <div className="min-h-screen font-jost">
      <Toaster position="top-center" />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <AboutSection />
        <GallerySection />
        <InstagramSection />
        <ContactSection
          selectedService={selectedService}
          onClearService={() => setSelectedService(null)}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
