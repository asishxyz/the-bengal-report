import Link from "next/link";
import { Facebook, Twitter, Youtube, Instagram } from "lucide-react";

const SECTIONS = [
  {
    title: "News",
    links: [
      ["National", "/category/national"],
      ["International", "/category/international"],
      ["Politics", "/category/politics"],
      ["Business", "/category/business"],
    ],
  },
  {
    title: "Lifestyle",
    links: [
      ["Technology", "/category/technology"],
      ["Sports", "/category/sports"],
      ["Entertainment", "/category/entertainment"],
      ["Health", "/category/health"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Contact", "/contact"],
      ["Privacy Policy", "/privacy"],
      ["Terms of Service", "/terms"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-gray-300 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-14 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <span className="text-2xl font-extrabold text-white">
            T<span className="text-brand">B</span>R
          </span>
          <p className="mt-3 text-sm text-gray-400 max-w-xs">
            The Bengal Report — Truth. Perspective. Impact. Independent,
            fast and trustworthy journalism.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-white/10 hover:bg-brand transition">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Twitter" className="p-2 rounded-full bg-white/10 hover:bg-brand transition">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" aria-label="YouTube" className="p-2 rounded-full bg-white/10 hover:bg-brand transition">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-white/10 hover:bg-brand transition">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {SECTIONS.map((section) => (
          <div key={section.title}>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              {section.title}
            </h4>
            <ul className="space-y-2 text-sm">
              {section.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-brand transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} The Bengal Report. All rights reserved.</p>
          <p>Truth. Perspective. Impact.</p>
        </div>
      </div>
    </footer>
  );
}
