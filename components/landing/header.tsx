"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, MessageCircle, X } from "lucide-react"
import Link from "next/link"
import { useI18n, LanguageSwitcher } from "@/lib/i18n"
import { WHATSAPP_CONFIG } from "@/lib/config"

export function Header() {
  const { t } = useI18n()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: "/paquetes-las-lenas", label: "Paquetes", sublabel: "Las Leñas", isPage: true, twoLine: true },
    { href: "/traslados-las-lenas", label: "Transfers", sublabel: "Las Leñas", isPage: true, twoLine: true },
    { href: "/mendoza", label: "Mendoza", sublabel: "Traslados", isPage: true, twoLine: true },
    { href: "/san-rafael-malargue", label: "Sur", sublabel: "San Rafael · Malargüe", isPage: true, twoLine: true },
    { href: "#agencies", label: t("nav.agencies"), isPage: false, twoLine: false },
    { href: "#about", label: t("nav.about"), isPage: false, twoLine: false },
    { href: "#contact", label: t("nav.contact"), isPage: false, twoLine: false },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleWhatsApp = () => {
    WHATSAPP_CONFIG.open()
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0B0B0B]/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6">
        <nav className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="font-serif text-xl md:text-2xl font-bold text-white tracking-tight">
              XUMA<span className="text-xuma-accent">.</span>TRAVEL
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-white/80 hover:text-white text-sm font-medium transition-colors duration-200 ${
                  link.twoLine ? "text-center leading-tight" : ""
                }`}
              >
                {link.twoLine ? (
                  <span className="flex flex-col items-center">
                    <span>{link.label}</span>
                    <span className="text-xs text-white/60">{link.sublabel}</span>
                  </span>
                ) : (
                  link.label
                )}
              </Link>
            ))}
          </div>

          {/* Language Switcher & CTA */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <LanguageSwitcher />
            <Button
              onClick={handleWhatsApp}
              size="sm"
              className="bg-xuma-primary hover:bg-xuma-primary-dark text-white font-medium"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              {t("nav.whatsapp")}
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="flex lg:hidden items-center gap-3">
            <LanguageSwitcher />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <Menu className="w-6 h-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#0B0B0B] border-[#0B0B0B] w-full sm:w-80">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-serif text-xl font-bold text-white">
                      XUMA<span className="text-xuma-accent">.</span>TRAVEL
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                      className="text-white hover:bg-white/10"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>

                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-white/80 hover:text-white text-lg font-medium py-2 transition-colors duration-200"
                      >
                        {link.twoLine ? `${link.label} ${link.sublabel}` : link.label}
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-auto pt-8">
                    <Button
                      onClick={() => {
                        handleWhatsApp()
                        setIsOpen(false)
                      }}
                      size="lg"
                      className="w-full bg-xuma-primary hover:bg-xuma-primary-dark text-white font-medium"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      {t("nav.whatsapp")}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  )
}
