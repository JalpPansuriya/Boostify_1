import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="font-display text-4xl mb-12">Account Settings</h1>
        
        <div className="space-y-12">
          <section>
            <h3 className="text-lg font-semibold mb-4">Profile</h3>
            <div className="p-6 rounded-xl border border-border space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white text-xl font-bold">JB</div>
                <Button variant="outline" size="sm">Change Avatar</Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Display Name</label>
                  <input className="w-full p-2 border-b border-border focus:outline-none" defaultValue="Jane Baker" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Email</label>
                  <input className="w-full p-2 border-b border-border focus:outline-none" defaultValue="jane@nexora.ai" />
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4">Preferences</h3>
            <div className="p-6 rounded-xl border border-border space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive daily summaries of agent activity.</p>
                </div>
                <div className="w-10 h-5 bg-accent rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}