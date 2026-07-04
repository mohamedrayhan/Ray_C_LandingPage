"use client";

import React from "react";
import Link from "next/link";
import { Shield, MessageSquare } from "lucide-react";
import { Button } from "../ui/Button";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-[#ffffff]/40 dark:bg-[#0d0e12]/40 backdrop-blur-md relative z-10 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 sm:gap-8">
        
        {/* Branding & Newsletter */}
        <div className="lg:col-span-2 space-y-6">
          <Link href="#" className="flex items-center gap-2">
            <div className="p-1.5 bg-purple-600 rounded-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-foreground">
              Ray_C
            </span>
          </Link>
          <p className="text-sm text-muted max-w-sm">
            Ray_C is your intelligent desktop AI companion. It connects directly with your workspace to automate tasks, summarize intelligence, and boost output.
          </p>
          <div className="space-y-3 max-w-md">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-foreground">
              Subscribe to updates
            </h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 px-4 py-2 text-sm bg-card border border-border rounded-xl focus:border-purple-500 outline-none text-foreground"
              />
              <Button size="sm">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-foreground">Product</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="#features" className="hover:text-foreground transition-colors">Features</Link></li>
            <li><Link href="#showcase" className="hover:text-foreground transition-colors">Showcase</Link></li>
            <li><Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Download Client</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-foreground">Resources</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="#" className="hover:text-foreground transition-colors">Documentation</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">API Reference</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Plugin Hub</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Developer SDK</Link></li>
          </ul>
        </div>

        {/* Links Column 3 */}
        <div className="space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-foreground">Company</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Security Overview</Link></li>
            <li><Link href="#" className="hover:text-foreground transition-colors">Brand Assets</Link></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <span>© {new Date().getFullYear()} Ray_C Team. All rights reserved.</span>
        
        {/* Social Links */}
        <div className="flex gap-4">
          <Link href="#" className="p-2 hover:text-foreground hover:bg-card-foreground/5 rounded-xl transition-colors" aria-label="GitHub">
            <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/>
            </svg>
          </Link>
          <Link href="#" className="p-2 hover:text-foreground hover:bg-card-foreground/5 rounded-xl transition-colors" aria-label="Twitter">
            <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </Link>
          <Link href="#" className="p-2 hover:text-foreground hover:bg-card-foreground/5 rounded-xl transition-colors" aria-label="Discord">
            <MessageSquare className="w-4.5 h-4.5" />
          </Link>
          <Link href="#" className="p-2 hover:text-foreground hover:bg-card-foreground/5 rounded-xl transition-colors" aria-label="LinkedIn">
            <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
};
