import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="bg-gradient-hero py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-primary-foreground">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-primary-foreground/80">
                Get exclusive offers and updates on new products
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Input
                placeholder="Enter your email"
                className="bg-background/10 border-background/20 text-primary-foreground placeholder:text-primary-foreground/50 md:w-72"
              />
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-12 h-12 bg-gradient-warm rounded-full flex items-center justify-center">
                  <span className="text-2xl">👑</span>
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold">New Royal</h2>
                  <p className="text-sm text-background/60">Food Services Pvt. Ltd</p>
                </div>
              </div>
              <p className="text-background/70 mb-6">
                Premium packaged food products with authentic taste and quality. Serving Indian households since 1995.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display text-lg font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link to="/" className="text-background/70 hover:text-primary transition-colors">Home</Link></li>
                <li><Link to="/products" className="text-background/70 hover:text-primary transition-colors">All Products</Link></li>
                <li><Link to="/about" className="text-background/70 hover:text-primary transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="text-background/70 hover:text-primary transition-colors">Contact</Link></li>
                <li><Link to="/track-order" className="text-background/70 hover:text-primary transition-colors">Track Order</Link></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-display text-lg font-semibold mb-6">Categories</h3>
              <ul className="space-y-3">
                <li><Link to="/products?category=spices" className="text-background/70 hover:text-primary transition-colors">Spices & Masalas</Link></li>
                <li><Link to="/products?category=snacks" className="text-background/70 hover:text-primary transition-colors">Ready Snacks</Link></li>
                <li><Link to="/products?category=pickles" className="text-background/70 hover:text-primary transition-colors">Pickles & Chutneys</Link></li>
                <li><Link to="/products?category=sweets" className="text-background/70 hover:text-primary transition-colors">Traditional Sweets</Link></li>
                <li><Link to="/products?category=healthy" className="text-background/70 hover:text-primary transition-colors">Health Foods</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-display text-lg font-semibold mb-6">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <span className="text-background/70">
                    123 Food Street, Industrial Area<br />
                    Mumbai, Maharashtra 400001
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="text-background/70">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <span className="text-background/70">info@newroyalfoods.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/60">
            <p>© 2024 New Royal Food Services Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link to="/refund" className="hover:text-primary transition-colors">Refund Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
