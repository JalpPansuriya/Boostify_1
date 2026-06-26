import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl mb-4">Get in Touch</h1>
          <p className="text-muted-foreground">Have questions about GPT-5 automation? We're here to help.</p>
        </div>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium uppercase">First Name</label>
              <input className="w-full p-3 rounded-lg border border-border bg-muted/30 focus:outline-none focus:ring-2 focus:ring-accent/20" placeholder="Jane" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium uppercase">Last Name</label>
              <input className="w-full p-3 rounded-lg border border-border bg-muted/30 focus:outline-none focus:ring-2 focus:ring-accent/20" placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium uppercase">Email</label>
            <input className="w-full p-3 rounded-lg border border-border bg-muted/30 focus:outline-none focus:ring-2 focus:ring-accent/20" placeholder="jane@company.com" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium uppercase">Message</label>
            <textarea className="w-full p-3 rounded-lg border border-border bg-muted/30 h-32 focus:outline-none focus:ring-2 focus:ring-accent/20" placeholder="Tell us about your project..." />
          </div>
          <Button className="w-full py-4" variant="accent">Send Message</Button>
        </form>
      </main>
    </div>
  );
}