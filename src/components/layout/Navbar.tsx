import { Link, NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { FiStar } from 'react-icons/fi';
import { cn } from '@/lib/utils';

export default function Navbar() {
  return (
    <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 lg:px-20 py-5 bg-white/80 backdrop-blur-sm border-b border-border">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="text-accent transition-transform group-hover:rotate-12">
          <FiStar className="w-6 h-6 fill-current" />
        </div>
        <span className="text-xl font-semibold tracking-tight text-foreground">
          Nexora
        </span>
      </Link>
      
      <div className="hidden md:flex items-center gap-8">
        {[ 
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
          { name: 'About', path: '/about' },
          { name: 'Contact', path: '/contact' }
        ].map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              cn(
                "text-sm font-medium transition-colors hover:text-foreground",
                isActive ? "text-foreground" : "text-muted-foreground"
              )
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      <Link to="/login">
        <Button size="md">
          Get Started
        </Button>
      </Link>
    </nav>
  );
}