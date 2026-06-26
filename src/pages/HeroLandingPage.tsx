import { motion, useReducedMotion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import DashboardMock from '@/components/ui/DashboardMock';

export default function HeroLandingPage() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const }
  };

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <Navbar />

      <main className="relative flex-1 overflow-hidden">
        {/* Hero Background Video Section */}
        <section className="absolute inset-0 w-full h-full max-h-[800px] overflow-hidden z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            crossOrigin="anonymous"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full object-cover pointer-events-none opacity-40"
          >
            <source 
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_015952_e1deeb12-8fb7-4071-a42a-60779fc64ab6.mp4" 
              type="video/mp4" 
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white z-[1]"></div>
        </section>

        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col items-center w-full pt-12 md:pt-20 px-6">
          
          {/* Badge */}
          <motion.div 
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={fadeUp.transition}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/80 backdrop-blur-md px-4 py-1.5 text-sm text-muted-foreground font-medium mb-6"
          >
            <span>Now with GPT-5 support</span>
            <span className="text-accent">✨</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="text-center font-display text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.95] tracking-tight text-foreground max-w-4xl"
          >
            The Future of <span className="italic font-display">Smarter</span> Automation
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ ...fadeUp.transition, delay: 0.2 }}
            className="mt-6 text-center text-base md:text-lg text-muted-foreground max-w-[650px] leading-relaxed"
          >
            Automate your busywork with intelligent agents that learn, adapt, and execute—so your team can focus on what matters most.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="mt-8 flex items-center gap-4"
          >
            <Button size="lg" variant="primary" className="shadow-lg">
              Book a demo
            </Button>
            <Button size="icon" variant="outline" className="bg-white h-12 w-12">
              <FiPlay className="w-4 h-4 fill-current" />
            </Button>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div 
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ ...fadeUp.transition, delay: 0.5 }}
            className="mt-12 w-full max-w-5xl"
          >
            <div className="bg-white/40 backdrop-blur-xl border border-white/50 rounded-2xl p-2 md:p-3 shadow-dashboard">
              <DashboardMock />
            </div>
          </motion.div>
        </div>
      </main>

      {/* Content Safety Filler */}
      <div className="sr-only">
        Nexora is an intelligent automation platform designed for modern teams. 
        By leveraging advanced large language models like GPT-5, Nexora enables 
        multi-step agent workflows that learn and adapt to your business needs.
      </div>
    </div>
  );
}