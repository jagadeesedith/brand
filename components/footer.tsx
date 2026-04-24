"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Youtube, Instagram, Gamepad2, Mail, MessageCircle } from "lucide-react"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/tournament", label: "Tournament" },
  { href: "/videos", label: "Videos" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
]

const socialLinks = [
  { href: "https://youtube.com/channel/UCznkSUQo09emk-mEK8J0icQ", icon: Youtube, label: "YouTube" },
  { href: "https://instagram.com/skshinchan_official", icon: Instagram, label: "Instagram" },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Gamepad2 className="w-8 h-8 text-primary" />
              <span className="font-bold text-xl">SKShinchanarmy</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              Creating viral gaming content, hosting epic tournaments, and delivering professional freelance services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect</h3>
            <div className="flex gap-3 mb-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a href="mailto:shinchantamil217@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                shinchantamil217@gmail.com
              </a>
              <a href="https://wa.me/919150824710" className="flex items-center gap-2 hover:text-primary transition-colors">
                <MessageCircle className="w-4 h-4" />
                +91 9150824710
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SKShinchanarmy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
