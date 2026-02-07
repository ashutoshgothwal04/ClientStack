import React from 'react';
import { MapPin, Phone, Mail, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-xl mb-4">PROPEASE</h3>
            <p style={{ color: 'hsl(var(--color-neutral-400))' }}>
              India's leading property rental platform connecting tenants with quality homes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul style={{ color: 'hsl(var(--color-neutral-400))' }} className="space-y-2">
              <li><a href="/" className="hover:text-white">Browse Properties</a></li>
              <li><a href="/" className="hover:text-white">For Owners</a></li>
              <li><a href="/" className="hover:text-white">About Us</a></li>
              <li><a href="/" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Popular Cities</h4>
            <ul style={{ color: 'hsl(var(--color-neutral-400))' }} className="space-y-2">
              <li>Delhi</li>
              <li>Mumbai</li>
              <li>Bangalore</li>
              <li>Hyderabad</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3" style={{ color: 'hsl(var(--color-neutral-400))' }}>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@propease.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91 1800-PROPEASE</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>All Major Indian Cities</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <p style={{ color: 'hsl(var(--color-neutral-400))' }}>
              &copy; 2025 PROPEASE. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Twitter className="w-5 h-5 cursor-pointer hover:text-blue-400" />
              <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-600" />
              <Linkedin className="w-5 h-5 cursor-pointer hover:text-blue-400" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
