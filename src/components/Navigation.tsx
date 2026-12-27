import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import riyadhAirLogo from "@/assets/footer-logo.png";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Staff", path: "/staff" },
    { name: "Fleet", path: "/fleet" },
    { name: "Operations & Routes", path: "/operations" },
    { name: "Ranks", path: "/ranks" },
    { name: "Events & Career Mode", path: "/events-career" },
    { name: "Contact", path: "/contact" },
    { name: "Join Now", path: "/join", isButton: true },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="glass-nav sticky top-0 z-50" aria-label="Main navigation">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img 
              src={riyadhAirLogo} 
              alt="Riyadh Air Logo" 
              className="h-12 w-auto rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4 xl:gap-6">
            {navItems.map((item) => (
              item.isButton ? (
                <Link
                  key={item.name}
                  to={item.path}
                  className="nav-join-link px-4 py-2 text-sm font-semibold rounded-md"
                >
                  {item.name}
                </Link>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "glass-nav-link text-sm font-medium",
                    isActive(item.path)
                      ? "is-active"
                      : ""
                  )}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>


          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-navigation" className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                item.isButton ? (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="nav-join-link block px-4 py-2 rounded-md text-center"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "glass-nav-link mobile-nav-link text-base font-medium px-4 py-2 rounded-md",
                      isActive(item.path)
                        ? "is-active"
                        : ""
                    )}
                  >
                    {item.name}
                  </Link>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;