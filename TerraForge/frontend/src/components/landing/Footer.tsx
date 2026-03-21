import { Globe2, Twitter, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t bg-white pt-16 pb-8 px-6" style={{ borderColor: "hsl(214 32% 90%)" }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Brand Column */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, hsl(152 78% 38%), hsl(152 78% 30%))", boxShadow: "0 2px 8px hsl(152 78% 38% / 0.3)" }}>
              <Globe2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-display font-bold tracking-tight">
              <span style={{ color: "hsl(152 78% 36%)" }}>Terra</span>
              <span style={{ color: "hsl(217 89% 55%)" }}>Forge</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-6" style={{ color: "hsl(215 16% 44%)" }}>
            The Environmental Operating System for predicting, tracking, and mitigating disaster cascade effects in real-time.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors text-gray-500 hover:text-gray-900">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors text-gray-500 hover:text-gray-900">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors text-gray-500 hover:text-gray-900">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links Columns */}
        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: "hsl(222 47% 12%)" }}>Platform</h3>
          <ul className="space-y-3">
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Wildfire Tracking</Link></li>
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>AQI Monitoring</Link></li>
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Agriculture Insights</Link></li>
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Economic Impact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: "hsl(222 47% 12%)" }}>Resources</h3>
          <ul className="space-y-3">
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Documentation</Link></li>
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>API Reference</Link></li>
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Case Studies</Link></li>
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Blog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ color: "hsl(222 47% 12%)" }}>Company</h3>
          <ul className="space-y-3">
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>About Us</Link></li>
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Careers</Link></li>
            <li><Link to="#" className="text-sm hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Privacy Policy</Link></li>
            <li>
              <a href="mailto:contact@terraforge.io" className="text-sm flex items-center gap-2 hover:underline" style={{ color: "hsl(215 16% 56%)" }}>
                <Mail className="w-4 h-4" /> Contact
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: "hsl(214 32% 90%)" }}>
        <p className="text-xs" style={{ color: "hsl(215 16% 56%)" }}>
          © {new Date().getFullYear()} TerraForge. Environmental Intelligence Platform.
        </p>
        <div className="flex gap-4">
          <Link to="#" className="text-xs hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Terms of Service</Link>
          <Link to="#" className="text-xs hover:underline" style={{ color: "hsl(215 16% 56%)" }}>Privacy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;