'use client';

import { useState } from 'react';
import { Activity, BarChart3, Terminal, AlertCircle, Cpu, GitBranch } from 'lucide-react';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setIsSuccess(false);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }
      
      setMessage('🎉 Success! You\'re on the waitlist.');
      setIsSuccess(true);
      setEmail('');
    } catch (error: any) {
      setMessage(error.message);
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Real-time Monitoring",
      description: "Automatic instrumentation for popular agent frameworks"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Performance Analytics",
      description: "Decision tree visualization showing agent reasoning"
    },
    {
      icon: <Terminal className="w-8 h-8" />,
      title: "Debug Console",
      description: "Cost tracking per agent run (tokens, API calls)"
    },
    {
      icon: <AlertCircle className="w-8 h-8" />,
      title: "Error Tracking",
      description: "Error replay and time-travel debugging"
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Resource Monitoring",
      description: "Performance profiling and bottleneck detection"
    },
    {
      icon: <GitBranch className="w-8 h-8" />,
      title: "Version Control",
      description: "Anomaly detection for unusual agent behavior"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="border-b border-gray-800 backdrop-blur-sm bg-black/50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Activity className="w-8 h-8 text-purple-500" />
                <span className="text-xl font-bold">AgentScope</span>
              </div>
              <div className="flex items-center space-x-6">
                <a href="#features" className="hover:text-purple-400 transition-colors">Features</a>
                <a href="#waitlist" className="hover:text-purple-400 transition-colors">Join Waitlist</a>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm text-purple-300">Now in Early Access</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              AgentScope
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
              Observability and Debugging Platform for AI Agents
            </p>

            {/* Terminal Preview */}
            <div className="bg-gray-900 rounded-lg border border-gray-800 p-4 mb-12 text-left max-w-2xl mx-auto">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-500 ml-4">agent-monitor.sh</span>
              </div>
              <div className="font-mono text-sm">
                <div className="text-green-400">$ agentscope monitor --agent-id a1b2c3</div>
                <div className="text-gray-400 mt-2">
                  <div>📊 Agent Performance Dashboard</div>
                  <div>├─ Response Time: <span className="text-green-400">124ms</span></div>
                  <div>├─ Memory Usage: <span className="text-yellow-400">512MB</span></div>
                  <div>├─ API Calls: <span className="text-blue-400">1,247</span></div>
                  <div>└─ Error Rate: <span className="text-green-400">0.02%</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="container mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold text-center mb-16">
            Everything You Need to <span className="text-purple-400">Debug AI Agents</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                <div className="text-purple-400 mb-4 group-hover:text-purple-300 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Waitlist Section */}
        <section id="waitlist" className="container mx-auto px-6 py-20">
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl p-8 md:p-12 border border-purple-500/20 backdrop-blur-sm">
              <h2 className="text-3xl font-bold text-center mb-4">
                Get Early Access
              </h2>
              <p className="text-gray-400 text-center mb-8">
                Join the waitlist and be among the first to revolutionize your AI agent debugging workflow.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 px-6 py-4 bg-gray-900/50 border border-gray-700 rounded-lg focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                  >
                    {isLoading ? 'Joining...' : 'Join Waitlist'}
                  </button>
                </div>
                {message && (
                  <p className={`text-center text-sm ${isSuccess ? 'text-green-400' : 'text-red-400'}`}>
                    {message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-800 py-8 mt-20">
          <div className="container mx-auto px-6 text-center text-gray-500">
            <p>&copy; 2024 AgentScope. Built for developers, by developers.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
