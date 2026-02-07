import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 px-6 md:px-12 lg:px-24 border-t border-zinc-900">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
           <Link href="/" className="text-2xl font-bold tracking-tighter text-amber-500 mb-6 block">
                SAWLA<span className="text-white">FILMS</span>
            </Link>
            <p className="mb-6 max-w-xs">
                Your trusted production partner in Ethiopia. We handle the red tape so you can focus on the story.
            </p>
            <div className="flex gap-4">
                <SocialIcon icon={Facebook} />
                <SocialIcon icon={Twitter} />
                <SocialIcon icon={Instagram} />
                <SocialIcon icon={Linkedin} />
            </div>
        </div>

        {/* Links */}
        <div>
            <h3 className="text-white font-bold mb-4">Services</h3>
            <ul className="space-y-2">
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Permits</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Logistics</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Equipment</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Scouting</Link></li>
            </ul>
        </div>

         {/* Links */}
         <div>
            <h3 className="text-white font-bold mb-4">Company</h3>
            <ul className="space-y-2">
                 <li><Link href="#" className="hover:text-amber-500 transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Portfolio</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-amber-500 transition-colors">Contact</Link></li>
            </ul>
        </div>

         {/* Contact */}
         <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <ul className="space-y-4">
                <li className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-amber-500 shrink-0" />
                    <span>Addis Ababa, Ethiopia<br/>Bole Subcity, Woreda 03</span>
                </li>
                <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-amber-500 shrink-0" />
                    <span>hello@sawlafilms.com</span>
                </li>
                 <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-amber-500 shrink-0" />
                    <span>+251 911 234 567</span>
                </li>
            </ul>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Sawla Films. All rights reserved.</p>
          <div className="flex gap-6">
              <Link href="#" className="hover:text-white">Privacy Policy</Link>
              <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon: Icon }: { icon: any }) {
    return (
        <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-zinc-900 text-white hover:bg-amber-500 hover:text-black transition-colors">
            <Icon className="h-4 w-4" />
        </a>
    )
}
