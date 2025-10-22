import { useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  const links = {
    en: [
      { name: "Home", href: "#" },
      { name: "Programs", href: "#programs" },
      { name: "Trainers", href: "#trainers" },
      { name: "Contact", href: "#contact" },
    ],
    ar: [
      { name: "الرئيسية", href: "#" },
      { name: "البرامج", href: "#programs" },
      { name: "المدربون", href: "#trainers" },
      { name: "اتصل بنا", href: "#contact" },
    ],
  };

  const isArabic = language === "ar";

  return (
    <header
      dir={isArabic ? "rtl" : "ltr"}
      className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md shadow-md"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-extrabold text-red-500 tracking-wide">
          ASBB
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-x-8 text-white font-medium">
          {links[language].map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-red-500 transition-colors duration-200 whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-x-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="text-white border border-red-600 px-3 py-1 rounded-lg hover:bg-red-600 transition whitespace-nowrap"
          >
            {isArabic ? "English" : "العربية"}
          </button>

          {/* Join Button */}
          <button className="hidden md:block bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl font-semibold transition whitespace-nowrap">
            {isArabic ? "انضم الآن" : "Join Now"}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/90 text-white px-6 py-4 space-y-4 text-center">
          {links[language].map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block text-lg hover:text-red-500 transition-colors whitespace-nowrap"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl font-semibold transition whitespace-nowrap">
            {isArabic ? "انضم الآن" : "Join Now"}
          </button>
        </div>
      )}
    </header>
  );
}
