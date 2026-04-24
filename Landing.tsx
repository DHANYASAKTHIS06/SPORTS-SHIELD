import { Link } from "react-router";
import { Shield, Lock, Zap, Eye, CheckCircle, TrendingUp } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: Lock,
      title: "Blockchain Security",
      description: "Immutable protection with decentralized verification",
    },
    {
      icon: Zap,
      title: "AI Detection",
      description: "Advanced machine learning to identify unauthorized content",
    },
    {
      icon: Shield,
      title: "Digital Watermarking",
      description: "Invisible, tamper-proof marks on every asset",
    },
    {
      icon: Eye,
      title: "Real-time Monitoring",
      description: "24/7 surveillance across platforms and channels",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-[#0f1320]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00d9ff] to-[#00ff88] flex items-center justify-center">
              <Shield className="w-6 h-6 text-background" />
            </div>
            <span className="text-2xl font-bold">SportShield</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-6 py-2 rounded-lg text-foreground hover:bg-secondary transition-colors"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-background font-medium hover:shadow-lg hover:shadow-[#00d9ff]/50 transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-secondary border border-[#00d9ff]/30 mb-6">
            <span className="text-sm text-[#00d9ff]">Powered by Blockchain & AI</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#00d9ff] via-[#00ff88] to-[#00d9ff] bg-clip-text text-transparent">
            Protecting the Integrity of Digital Sports Media
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
            Secure your sports videos and images with cutting-edge blockchain technology,
            AI-powered detection, and invisible watermarking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-background font-medium hover:shadow-2xl hover:shadow-[#00d9ff]/50 transition-all"
            >
              Get Started Free
            </Link>
            <Link
              to="/dashboard/verify"
              className="px-8 py-4 rounded-lg border-2 border-[#00ff88] text-[#00ff88] font-medium hover:bg-[#00ff88]/10 transition-all"
            >
              Verify Media
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Enterprise-Grade Protection</h2>
            <p className="text-muted-foreground text-lg">
              Every layer of security working together to protect your assets
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-card border border-border hover:border-[#00d9ff]/50 hover:shadow-xl hover:shadow-[#00d9ff]/10 transition-all group"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00d9ff]/20 to-[#00ff88]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-[#00d9ff]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-r from-[#00d9ff]/10 via-transparent to-[#00ff88]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Upload & Protect",
                description: "Upload your media and generate a unique cryptographic hash",
              },
              {
                step: "02",
                title: "Watermark & Store",
                description: "Apply invisible watermarks and store on blockchain",
              },
              {
                step: "03",
                title: "Monitor & Detect",
                description: "AI constantly scans for unauthorized usage across platforms",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d9ff] to-[#00ff88] text-background text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-card to-secondary border border-[#00d9ff]/30">
            <h2 className="text-4xl font-bold mb-4">Ready to Protect Your Assets?</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join thousands of sports broadcasters securing their digital media
            </p>
            <Link
              to="/signup"
              className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-background font-medium hover:shadow-2xl hover:shadow-[#00d9ff]/50 transition-all"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2026 SportShield. Protecting Digital Sports Media.</p>
        </div>
      </footer>
    </div>
  );
}
