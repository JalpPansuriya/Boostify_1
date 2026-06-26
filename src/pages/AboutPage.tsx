import Navbar from '@/components/layout/Navbar';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="font-display text-5xl mb-8">Our Mission</h1>
        <div className="prose prose-lg text-muted-foreground space-y-6">
          <p>
            Nexora was founded on the belief that human potential is wasted on repetitive busywork. 
            With the advent of GPT-5 and advanced intelligent agents, we are building the orchestration 
            layer for the autonomous enterprise.
          </p>
          <p>
            We combine premium design with high-performance engineering to provide tools that aren't 
            just functional, but delightful to use. Our team of AI researchers and designers work 
            at the intersection of cognitive automation and user experience.
          </p>
        </div>
      </main>
    </div>
  );
}