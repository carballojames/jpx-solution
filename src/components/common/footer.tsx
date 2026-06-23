import { Link } from '@tanstack/react-router';

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest dark:bg-[#252527] text-[#1d1d1f] dark:text-white py-16 md:px-8 border-t border-border">
      <div className="w-full mx-auto px-40">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="md:col-span-1">
            <h3 className="text-[14px] font-semibold tracking-[-0.224px] text-[#333333] dark:text-[#cccccc] mb-4">Services</h3>
            <ul className="flex flex-col space-y-2 text-[17px] font-normal leading-[2.41] tracking-[-0.374px]">
              <li><Link to="/" className="hover:text-primary transition-colors">Systems</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Workflows</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Dashboards</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Automation</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Strategy</Link></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h3 className="text-[14px] font-semibold tracking-[-0.224px] text-[#333333] dark:text-[#cccccc] mb-4">Solutions</h3>
            <ul className="flex flex-col space-y-2 text-[17px] font-normal leading-[2.41] tracking-[-0.374px]">
              <li><Link to="/" className="hover:text-primary transition-colors">Startups</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Enterprises</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Agencies</Link></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h3 className="text-[14px] font-semibold tracking-[-0.224px] text-[#333333] dark:text-[#cccccc] mb-4">Company</h3>
            <ul className="flex flex-col space-y-2 text-[17px] font-normal leading-[2.41] tracking-[-0.374px]">
              <li><Link to="/" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center text-[12px] text-[#7a7a7a] tracking-[-0.12px]">
          <p className="text-foreground text-[16px]">© {new Date().getFullYear()} JPX Solutions</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="/" className="hover:text-[#333333] dark:hover:text-[#cccccc] transition-colors">Privacy Policy</Link>
            <span className="hidden md:inline border-r border-[#d2d2d7] dark:border-[#333333]"></span>
            <Link to="/" className="hover:text-[#333333] dark:hover:text-[#cccccc] transition-colors">Terms of Use</Link>
            <span className="hidden md:inline border-r border-[#d2d2d7] dark:border-[#333333]"></span>
            <Link to="/" className="hover:text-[#333333] dark:hover:text-[#cccccc] transition-colors">Legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
