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
    <nav className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img 
              src={riyadhAirLogo} 
              alt="Riyadh Air Logo" 
              className="h-12 w-auto rounded-lg transition-all duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              item.isButton ? (
                <Link
                  key={item.name}
                  to={item.path}
                  className="px-4 py-2 text-sm font-semibold text-foreground rounded-md transition-all duration-200 hover:scale-105"
                  style={{
                    background: '#ffb3ab',
                    boxShadow: '0 2px 8px rgba(255, 179, 171, 0.3)',
                  }}
                >
                  {item.name}
                </Link>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "text-sm font-medium transition-colors duration-200 hover:text-primary",
                    isActive(item.path)
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-muted-foreground"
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
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                item.isButton ? (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-semibold text-foreground px-4 py-2 rounded-md text-center"
                    style={{
                      background: '#ffb3ab',
                    }}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-base font-medium transition-colors duration-200 hover:text-primary px-4 py-2 rounded-md",
                      isActive(item.path)
                        ? "text-primary bg-primary-light"
                        : "text-muted-foreground hover:bg-muted"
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