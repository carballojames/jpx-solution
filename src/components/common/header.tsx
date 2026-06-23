import { Link } from '@tanstack/react-router';
import { Button } from '../ui/button';
import { Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About Us', href: '/about' },
];

export function Header() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.toggle('dark');
    setIsDark(root.classList.contains('dark'));
  };

  return (
    <header className="bg-background/50 backdrop-blur-md text-primary h-[70px] flex items-center justify-evenly px-4 lg:px-8 fixed top-0 w-full z-50 border-b border-border/40">
      <div className="flex items-center justify-center gap-8  w-full">
        <Link to="/" className="">
          <img 
            src="/logo-png.png" 
            alt="Business Logo" 
            className="h-[50px] opacity-90 hover:opacity-100 transition-opacity" 
          />
        </Link>
      </div>
      <div className="w-full flex justify-center items-center">
        <nav className="hidden md:flex items-center gap-8 text-[12px] font-normal tracking-[-0.12px] ">
          {NAV_LINKS.map((link) => (
            <Button 
              key={link.label} 
              asChild
              variant="ghost"
              className="text-primary hover:text-primary hover:bg-surface-container-high hover:-translate-y-1 hover:shadow-md transition-all duration-300 rounded-full"
            >
              <Link to={link.href as any}>
                {link.label}
              </Link>
            </Button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-8 text-white  w-full justify-center">
        <Button className=" transition-colors" asChild>
          <Link to="/contact">Contact Us</Link>
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleTheme} 
          className="text-primary hover:bg-surface-container-high hover:-translate-y-1 hover:shadow-md transition-all duration-300 rounded-full"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>
    </header>
  );
}
