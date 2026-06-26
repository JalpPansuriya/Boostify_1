import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { FiStar } from 'react-icons/fi';
import { FaGoogle, FaApple } from 'react-icons/fa';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl border border-border">
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <FiStar className="w-8 h-8 text-accent fill-current" />
            <span className="text-2xl font-semibold tracking-tight">Nexora</span>
          </Link>
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-muted-foreground text-sm">Log in to your automation hub</p>
        </div>

        <div className="space-y-3 mb-6">
          <Button variant="outline" className="w-full gap-2">
            <FaGoogle /> Continue with Google
          </Button>
          <Button variant="outline" className="w-full gap-2">
            <FaApple className="text-lg" /> Continue with Apple
          </Button>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-muted-foreground">Or email</span></div>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input className="w-full p-3 rounded-lg border border-border focus:ring-2 focus:ring-accent/20 focus:outline-none" placeholder="Email address" />
          <input className="w-full p-3 rounded-lg border border-border focus:ring-2 focus:ring-accent/20 focus:outline-none" type="password" placeholder="Password" />
          <Link to="/dashboard" className="block">
            <Button className="w-full py-4 font-bold" variant="primary">Sign In</Button>
          </Link>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Don't have an account? <Link to="/" className="text-accent font-semibold">Join waitlist</Link>
        </p>
      </div>
    </div>
  );
}