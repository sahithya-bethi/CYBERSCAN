import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Fingerprint, Sparkles, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import NetworkVisualization from '@/components/NetworkVisualization.jsx';

const HomePage = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Quick Scan',
      description: 'Lightning-fast threat detection in seconds. Upload files or paste URLs for instant security analysis.',
    },
    {
      icon: <Fingerprint className="w-8 h-8" />,
      title: 'Deep Analysis',
      description: 'Comprehensive behavioral analysis and pattern recognition to identify sophisticated threats.',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'AI Detection',
      description: 'Machine learning algorithms trained on millions of threat signatures for accurate detection.',
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: 'Real-time Protection',
      description: 'Continuous monitoring and instant alerts for emerging threats and vulnerabilities.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>CyberScan - Advanced Threat Detection & Security Scanning</title>
        <meta name="description" content="Protect your digital assets with CyberScan's AI-powered threat detection. Quick scans, deep analysis, and real-time protection against malware, phishing, and ransomware." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1667371927761-8fa90f33a248)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
          </div>

          {/* Animated Gradient Overlay */}
          <div className="absolute inset-0 z-0 animate-gradient bg-gradient-to-br from-[hsl(162,100%,50%)]/10 via-[hsl(216,100%,50%)]/10 to-[hsl(169,100%,50%)]/10" />

          {/* Network Visualization */}
          <NetworkVisualization />

          {/* Hero Content */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-glow-blue"
                style={{ 
                  letterSpacing: '-0.02em',
                  color: 'hsl(var(--primary))',
                  textBalance: 'balance',
                }}
              >
                CyberScan
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto" style={{ textBalance: 'balance' }}>
                Scan. Detect. Secure.
              </p>
              <p className="text-base md:text-lg text-muted-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
                Advanced AI-powered threat detection to protect your digital assets from malware, phishing, ransomware, and emerging cyber threats.
              </p>
              <Link to="/scanner">
                <Button 
                  size="lg" 
                  className="animate-pulse-glow text-lg px-8 py-6 transition-all duration-200 hover:scale-105 active:scale-[0.98]"
                >
                  Start Scanning
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-semibold mb-4" style={{ textBalance: 'balance' }}>
                Comprehensive security scanning
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Multi-layered threat detection powered by advanced algorithms and real-time intelligence.
              </p>
            </motion.div>

            {/* 2+2 Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full card-glow transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                        {feature.icon}
                      </div>
                      <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <Card className="card-glow-green p-12">
                <h2 className="text-3xl md:text-4xl font-semibold mb-6" style={{ textBalance: 'balance' }}>
                  Ready to secure your digital assets?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Start scanning files and URLs now. Get instant threat analysis and detailed security reports.
                </p>
                <Link to="/scanner">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 active:scale-[0.98]"
                  >
                    Launch Scanner
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </Card>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;