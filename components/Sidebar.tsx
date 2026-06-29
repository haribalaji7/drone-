"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import {
  Home, ScanLine, Leaf, Cloud, BarChart2, Map, Satellite, MessageSquare, DollarSign, TrendingUp, Sun, Moon, LogOut, MessageCircle, Phone, LucideIcon, Landmark, Newspaper, Menu, X
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useAuth } from "./AuthProvider";

const navItems = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Farm Setup", icon: Leaf, href: "/setup" },
  { label: "Farmers Hub", icon: Landmark, href: "/farmers-hub" },
  { label: "Scan & Crop Recommendation", icon: ScanLine, href: "/scan" },
  { label: "Satellite", icon: Satellite, href: "/satellite" },
  { label: "Crop Prices", icon: TrendingUp, href: "/crop-price" },
  { label: "Farm Assistant", icon: MessageSquare, href: "/assistant" },
];

const section2Items = [
  { label: "Soil", icon: Leaf, href: "/soil" },
  { label: "Weather", icon: Cloud, href: "/weather" },
  { label: "Map", icon: Map, href: "/farm-map" },
];

const section3Items = [
  { label: "Community", icon: MessageCircle, href: "/community" },
  { label: "Helpline", icon: Phone, href: "/helpline" },
];

const section4Items = [
  { label: "Finance", icon: DollarSign, href: "/finance" },
  { label: "Feedback", icon: MessageCircle, href: "/feedback" },
];

function NavLink({ item, pathname, onClick }: { item: { label: string; icon: LucideIcon; href: string }; pathname: string; onClick?: () => void }) {
  const Icon = item.icon;
  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      className={`sidebar-nav-item ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      <Icon size={15} />
      <span>{item.label}</span>
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { signOut, user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeSidebar = useCallback(() => setMobileOpen(false), []);

  // Close sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${mobileOpen ? "sidebar-overlay-visible" : ""}`}
        onClick={closeSidebar}
      />

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="flex items-center gap-2 mb-1">
            <span style={{ fontSize: 18 }}>🌱</span>
            <div>
              <div className="sidebar-brand-title">Agri Nova</div>
              <div className="sidebar-brand-subtitle">Your Agriculture Ai Platform</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} onClick={closeSidebar} />
          ))}
          
          <div className="sidebar-divider" />
          
          {section2Items.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} onClick={closeSidebar} />
          ))}
          
          <div className="sidebar-divider" />
          
          {section3Items.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} onClick={closeSidebar} />
          ))}
          
          <div className="sidebar-divider" />
          
          {section4Items.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} onClick={closeSidebar} />
          ))}
        </nav>

        <div className="sidebar-footer">
          <button onClick={toggleTheme} className="sidebar-footer-btn" title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
          </button>
          <button onClick={handleLogout} className="sidebar-footer-btn logout-btn" title="Logout">
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

