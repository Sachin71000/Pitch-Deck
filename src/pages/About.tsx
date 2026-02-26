// src/pages/About.tsx
import { Link } from "react-router-dom";
import { Sparkles, Users, Target, Globe, TrendingUp, Zap, Cpu, Leaf, Database, Shield, Heart, Rocket, Brain, Cloud, Battery } from "lucide-react";

const About = () => {
  // Updated 2025 trending sectors data
  const trendingSectors = [
    {
      icon: <Brain className="h-6 w-6" />,
      name: "Generative AI & Agents",
      growth: "68%",
      description: "Autonomous AI agents, multimodal models, and enterprise AI solutions",
      investment: "$89.4B",
      trend: "Shift from chatbots to AI coworkers",
      color: "from-purple-500 to-pink-500",
      startups: "12,400+",
      url:'https://docs.oracle.com/en-us/iaas/Content/generative-ai-agents/home.htm'
    },
    {
      icon: <Battery className="h-6 w-6" />,
      name: "Energy Storage",
      growth: "52%",
      description: "Solid-state batteries, grid-scale storage, and EV infrastructure",
      investment: "$67.8B",
      trend: "Breakthroughs in battery density",
      color: "from-green-500 to-emerald-500",
      startups: "8,900+",
      url:'https://onlinelibrary.wiley.com/journal/25784862'
    },
    {
      icon: <Cloud className="h-6 w-6" />,
      name: "Quantum Computing",
      growth: "45%",
      description: "Quantum advantage, error correction, and commercial applications",
      investment: "$42.3B",
      trend: "First practical quantum advantage achieved",
      color: "from-blue-500 to-cyan-500",
      startups: "3,200+",
      url:'https://www.ibm.com/think/topics/quantum-computing'},
    {
      icon: <Shield className="h-6 w-6" />,
      name: "AI Security",
      growth: "58%",
      description: "Model protection, AI governance, and adversarial defense",
      investment: "$38.9B",
      trend: "Critical infrastructure protection",
      color: "from-orange-500 to-red-500",
      startups: "5,600+",
      url:'https://www.ibm.com/think/topics/ai-security'
    },
    {
      icon: <Heart className="h-6 w-6" />,
      name: "Longevity Tech",
      growth: "47%",
      description: "Cellular reprogramming, senolytics, and age reversal therapies",
      investment: "$31.2B",
      trend: "First human trials showing promise",
      color: "from-pink-500 to-rose-500",
      startups: "4,800+",
      url:'https://www.morganstanley.com/ideas/investing-in-longevity-technologies'
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      name: "Space Economy",
      growth: "63%",
      description: "Orbital manufacturing, space resources, and lunar infrastructure",
      investment: "$54.7B",
      trend: "Commercial space stations development",
      color: "from-indigo-500 to-purple-500",
      startups: "2,100+",
      url:'https://www.oecd.org/en/topics/policy-issues/space-economy.html'
    }
  ];

  // Updated 2025 emerging trends
  const emergingTrends = [
    {
      title: "Spatial Computing",
      description: "AR/VR interfaces merging digital and physical worlds seamlessly",
      marketSize: "$28.9B",
      growthRate: "78% YoY",
      adoption: "Enterprise first",
      url:'https://www.nvidia.com/en-us/glossary/spatial-computing/'
    },
    {
      title: "Neurotechnology",
      description: "BCI interfaces, cognitive enhancement, and brain-computer integration",
      marketSize: "$14.2B",
      growthRate: "65% YoY",
      adoption: "Medical & consumer",
      url:'https://neurotechnology.com/'
    },
    {
      title: "Carbon Removal",
      description: "Direct air capture, enhanced weathering, and ocean-based solutions",
      marketSize: "$22.4B",
      growthRate: "82% YoY",
      adoption: "Corporate & government",
      url:'https://carboncredits.com/the-ultimate-guide-to-understanding-carbon-credits/'
    },
    {
      title: "Digital Biology",
      description: "AI-designed proteins, synthetic biology, and computational drug discovery",
      marketSize: "$18.7B",
      growthRate: "71% YoY",
      adoption: "Pharma & biotech",
      url:'https://a16z.com/digital-biology/'
    }
  ];

  // Updated 2025 investment insights
  const investmentInsights = [
    {
      metric: "Global VC Investment 2025",
      value: "$412B",
      change: "+19%",
      trend: "up",
      description: "Record funding despite market conditions",
      url:'https://alterdomus.com/insight/global-venture-capital-in-2025-a-bifurcating-market/'
    },
    {
      metric: "AI & Deep Tech",
      value: "$156B",
      change: "+48%",
      trend: "up",
      description: "Largest sector by funding",
      url:'https://www.goldmansachs.com/insights/articles/ai-investment-forecast-to-approach-200-billion-globally-by-2025'
    },
    {
      metric: "Seed & Pre-Seed",
      value: "$34B",
      change: "+22%",
      trend: "up",
      description: "Strong early-stage activity",
      url:'https://www.metal.so/collections/2025-pre-seed-funding-benchmarks-saas-startups-round-size-valuation-equity'
    },
    {
      metric: "Climate Tech",
      value: "$89B",
      change: "+35%",
      trend: "up",
      description: "Fastest growing category",
      url:'https://www.pwc.com/gx/en/issues/esg/climate-tech-investment-adaptation-ai.html'
    }
  ];

  // New: Success metrics
  const successMetrics = [
    {
      number: "8,500+",
      label: "Startups Supported",
      description: "Across 45 countries worldwide"
    },
    {
      number: "$3.2B+",
      label: "Funds Raised",
      description: "By startups using our platform"
    },
    {
      number: "42%",
      label: "Higher Success Rate",
      description: "Compared to industry average"
    },
    {
      number: "94%",
      label: "Founder Satisfaction",
      description: "Based on user feedback"
    }
  ];

  // New: Team expertise
  const teamExpertise = [
    {
      area: "AI & Machine Learning",
      experts: "15+ PhDs in AI research",
      focus: "Model optimization and deployment"
    },
    {
      area: "Venture Capital",
      experts: "Former partners from top VCs",
      focus: "Investment thesis and due diligence"
    },
    {
      area: "Startup Growth",
      experts: "Serial entrepreneurs",
      focus: "Scaling and market expansion"
    },
    {
      area: "Pitch Coaching",
      experts: "Professional communication coaches",
      focus: "Storytelling and delivery"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 mb-6 bg-gradient-to-r from-green-500/10 to-blue-500/10 px-6 py-3 rounded-full border border-green-500/20">
              <Sparkles className="h-5 w-5 text-green-400" />
              <span className="text-green-400 font-medium">2025 Market Insights</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              About PitchPerfect
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              The leading AI pitch coach for founders building the future in 2025's most promising sectors.
            </p>
          </div>

          {/* Success Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {successMetrics.map((metric, index) => (
              <div key={index} className="text-center group">
                <div className="bg-card rounded-2xl p-6 border border-primary/20 hover:border-green-400/30 transition-all duration-300 group-hover:scale-105">
                  <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-2">
                    {metric.number}
                  </div>
                  <div className="text-lg font-semibold text-foreground mb-1">{metric.label}</div>
                  <div className="text-sm text-muted-foreground">{metric.description}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Investment Insights */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">2025 Investment Landscape</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The funding environment has evolved dramatically. Here's what matters in 2025.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
             {investmentInsights.map((insight, index) => (
                     <Link
                       to={insight.url}
                       key={index}
                       className="group relative block"
                       target="_blank" // This should be inside the Link tag
                    >
            <div className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-6 border border-primary/20 hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className="text-2xl font-bold text-foreground mb-2">{insight.value}</div>
                <div className="text-sm font-medium text-muted-foreground mb-3">{insight.metric}</div>
                   <div className={`text-lg font-bold ${insight.trend === 'up' ? 'text-green-400' : 'text-red-400'} mb-2`}>
                           {insight.change}
                    </div>
                <div className="text-xs text-muted-foreground">{insight.description}</div>
            </div>
            </Link>
        ))}
            </div>
          </section>

          {/* Trending Sectors Section */}
          <section className="mb-20">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-4">
                <TrendingUp className="h-8 w-8 text-green-400" />
                <h2 className="text-4xl font-bold">2025's Hottest Sectors</h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Where smart capital is flowing in 2025. These sectors represent the future of innovation and growth.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {trendingSectors.map((sector, index) => (
            <Link 
                to={sector.url} 
                key={index}
                className="group relative block" // Add 'block' class
                target="_blank" // Optional: open in new tab
                 >
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative bg-card rounded-2xl p-6 border border-primary/20 hover:border-green-400/40 transition-all duration-300 group-hover:scale-105">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${sector.color} shadow-lg`}>
                        {sector.icon}
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-foreground">{sector.growth}</div>
                        <div className="text-xs text-muted-foreground">Growth Rate</div>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 text-foreground">{sector.name}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{sector.description}</p>
                    
                    <div className="space-y-3 pt-4 border-t border-primary/20">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Total Investment:</span>
                        <span className="font-bold text-foreground">{sector.investment}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Active Startups:</span>
                        <span className="font-semibold text-green-400">{sector.startups}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">2025 Trend:</span>
                        <span className="font-medium text-blue-400 text-right text-xs">{sector.trend}</span>
                      </div>
                    </div>
                </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Emerging Trends Section */}
          <section className="mb-20">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-4">
                <Zap className="h-8 w-8 text-blue-400" />
                <h2 className="text-4xl font-bold">Frontier Technologies</h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The cutting edge of innovation in 2025. These technologies are creating entirely new markets.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {emergingTrends.map((trend, index) => (
                 <Link 
                    to={trend.url} 
                    key={index}
                    className="block" // Add block class
                    target="_blank" // Optional: open in new tab
                >
             <div className="bg-gradient-to-br from-card to-muted/5 rounded-2xl p-8 border border-primary/20 hover:border-blue-400/30 transition-all duration-300 group hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-foreground">{trend.title}</h3>
                    <div className="flex flex-col items-end">
                      <div className="text-xs font-medium bg-green-400/20 text-green-400 px-3 py-1 rounded-full mb-1">
                        {trend.growthRate}
                      </div>
                      <div className="text-xs text-muted-foreground">{trend.adoption}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{trend.description}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-primary/20">
                    <span className="text-sm text-muted-foreground">Market Size (2025):</span>
                    <span className="text-lg font-bold text-foreground">{trend.marketSize}</span>
                  </div>
                </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Team Expertise Section */}
          <section className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Expertise</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Built by experts who understand both technology and venture capital.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamExpertise.map((expertise, index) => (
                <div key={index} className="bg-card rounded-2xl p-6 border border-primary/20 text-center hover:border-primary/40 transition-all duration-300">
                  <h3 className="text-lg font-bold text-foreground mb-3">{expertise.area}</h3>
                  <div className="text-sm text-muted-foreground mb-2">{expertise.experts}</div>
                  <div className="text-xs text-green-400 font-medium">{expertise.focus}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Mission Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            <div className="text-center p-8 rounded-2xl border border-primary/20 bg-card hover:border-green-400/30 transition-all duration-300">
              <Target className="h-14 w-14 text-green-400 mx-auto mb-6 p-3 bg-green-400/10 rounded-2xl" />
              <h3 className="text-2xl font-bold mb-4">Our Mission 2025</h3>
              <p className="text-muted-foreground leading-relaxed">
                Equip founders with AI-powered insights to navigate 2025's complex funding landscape and secure capital for world-changing ideas.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl border border-primary/20 bg-card hover:border-blue-400/30 transition-all duration-300">
              <Users className="h-14 w-14 text-blue-400 mx-auto mb-6 p-3 bg-blue-400/10 rounded-2xl" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                Create a world where every groundbreaking idea gets the funding it deserves, regardless of background or connections.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl border border-primary/20 bg-card hover:border-purple-400/30 transition-all duration-300">
              <Globe className="h-14 w-14 text-purple-400 mx-auto mb-6 p-3 bg-purple-400/10 rounded-2xl" />
              <h3 className="text-2xl font-bold mb-4">2025 Impact</h3>
              <p className="text-muted-foreground leading-relaxed">
                Helping founders raise $3.2B+ while pioneering AI-driven pitch optimization for frontier tech startups.
              </p>
            </div>
          </div>

          {/* Story Section */}
          <div className="bg-card rounded-3xl p-12 border border-primary/20 mb-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-500/5 to-blue-500/5 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-8 text-center">Leading the 2025 Pitch Revolution</h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed max-w-4xl mx-auto">
                <p>
                  In 2025, the startup landscape has transformed. With AI creating entirely new industries and climate tech becoming the largest investment category, 
                  founders face unprecedented complexity in communicating their vision. Traditional pitch methods no longer suffice for quantum computing startups 
                  or generative AI ventures.
                </p>
                <p>
                  PitchPerfect emerged as the solution, combining our team's deep expertise in frontier technologies with advanced AI analysis. We understand that 
                  pitching a longevity biotech company requires different metrics than a space infrastructure startup. Our platform provides sector-specific insights 
                  that resonate with specialized investors in 2025's fragmented VC landscape.
                </p>
                <p>
                  Today, we're the trusted partner for founders building the future—from carbon removal pioneers to AI agent developers. We've helped navigate 
                  the shift from generalist to specialist funding and empowered startups to articulate complex technologies with clarity and conviction.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-green-500/10 via-blue-500/5 to-purple-500/10 rounded-3xl p-12 border border-primary/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5"></div>
              <div className="relative">
                <h3 className="text-3xl font-bold mb-6">Build the Future in 2025</h3>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Whether you're pioneering spatial computing or revolutionizing energy storage, 
                  we'll help you craft the perfect pitch for today's specialized investors.
                </p>
                <Link 
                  to="/" 
                  className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-2xl hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <Sparkles className="h-6 w-6" />
                  <span className="text-lg">Start Your 2025 Pitch Journey</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;