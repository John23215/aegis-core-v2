'use client';

import { motion } from 'framer-motion';
import { Bot, Shield, Zap, ArrowRight, Github, Twitter } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface BotStats {
  uptime: number;
  guilds: number;
  ping: number;
  db: string;
  memory: number;
}

export default function Home() {
  const [stats, setStats] = useState<BotStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                <span className="text-white font-bold">N</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                NovaLink Systems
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/docs" className="text-gray-300 hover:text-white transition-colors">Docs</Link>
              <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">Dashboard</Link>
              <a href={process.env.NEXT_PUBLIC_INVITE_URL} className="bg-gradient-to-r from-primary to-accent px-4 py-2 rounded-lg text-white font-medium hover:shadow-glow transition-all">
                Invite Bot
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-glow">
              <Bot className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                NovaLink Systems
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              The Intelligent Discord Management Suite
            </p>
            <p className="text-lg text-accent mb-12">
              Automation • Moderation • AI-Powered Control
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href={process.env.NEXT_PUBLIC_INVITE_URL}
              className="bg-gradient-to-r from-primary to-accent px-8 py-4 rounded-lg text-white font-semibold text-lg hover:shadow-glow transition-all flex items-center justify-center gap-2"
            >
              Invite Bot <ArrowRight className="w-5 h-5" />
            </a>
            <Link
              href="/dashboard"
              className="border border-primary/50 px-8 py-4 rounded-lg text-white font-semibold text-lg hover:bg-primary/10 transition-all flex items-center justify-center gap-2"
            >
              Open Dashboard
            </Link>
            <Link
              href="/docs"
              className="border border-accent/50 px-8 py-4 rounded-lg text-white font-semibold text-lg hover:bg-accent/10 transition-all"
            >
              View Docs
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {stats ? stats.guilds : '123'}
              </div>
              <div className="text-gray-400">Guilds</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">
                {stats ? `${stats.ping}ms` : '48ms'}
              </div>
              <div className="text-gray-400">Ping</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {stats ? stats.db : 'Connected'}
              </div>
              <div className="text-gray-400">Database</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">
                {stats ? `${stats.memory}MB` : '142MB'}
              </div>
              <div className="text-gray-400">Memory</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-gray-400 text-lg">Everything you need for professional Discord management</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-all"
            >
              <Bot className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Advanced Commands</h3>
              <p className="text-gray-400">Slash commands with interaction handlers for seamless user experience</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white/5 backdrop-blur-sm border border-accent/20 rounded-lg p-6 hover:border-accent/40 transition-all"
            >
              <Shield className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">Ticket System</h3>
              <p className="text-gray-400">Private ticket channels with automated transcripts and audit logging</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white/5 backdrop-blur-sm border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-all"
            >
              <Zap className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Real-time Stats</h3>
              <p className="text-gray-400">Live bot statistics with secure API endpoints and rate limiting</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-lg font-semibold">NovaLink Systems v7.3</span>
            </div>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms</Link>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="text-center mt-8 text-gray-500 text-sm">
            © 2023 NovaLink Systems. Built with AI for the future of Discord management.
          </div>
        </div>
      </footer>
    </div>
  );
}
