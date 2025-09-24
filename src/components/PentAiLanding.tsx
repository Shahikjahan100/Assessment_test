'use client';

import React, { useEffect } from 'react';
import { Sparkles, ArrowUpRight, Check, Shield, FileText, Edit3, AlertTriangle, Grid3X3, Lock, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const PentAiLanding = () => {
  const testimonials = [
    {
      name: "Floyd Miles",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face&auto=format&q=80",
      text: "Magnis lacus laoreet pharetra commodo ac semper nam. Molestuda viverra mattis pellentesque consectetur nunc dignissim gravida duis. Ornare at turpis purus leo metus arcu arcu sed faucibus."
    },
    {
      name: "Esther Howard", 
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face&auto=format&q=80",
      text: "Arcu augue egestas nec facilisis volutpat tortor tempus vitae sit."
    },
    {
      name: "Erat consectetur",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face&auto=format&q=80", 
      text: "Diam tellus risus venenatis arcu sed pretium enim. Gravida odio tincidunt sem risus sit. Ac enim odio id accumsan pretium quisque venenatis suscipit lobortis."
    },
    {
      name: "Mauris pulvinar",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face&auto=format&q=80",
      text: "Quis ultricies molestie mauris convallis lectus orci. Accumsan vulputate tempor dapibus lorem."
    },
    {
      name: "Aliquet rhoncus",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face&auto=format&q=80",
      text: "Urna pellentesque in elementum lacus amet tristique. Nec elementum lacus urna quis odio. Posuere facilisi ultricies et donec mauris ornare interdum dui ut."
    },
    {
      name: "Egestas mauris",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face&auto=format&q=80",
      text: "Magna id ut eu amet blandit sit vector gravida. Massa praesent"
    },
    {
      name: "Placerat nisl",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face&auto=format&q=80",
      text: "Tristique nulla proin augue sit aliquam donec ornare. Aliquam diam egestas egestas feugiat lacinia. Facilisis sagittis nibh"
    },
    {
      name: "Magna tellus",
      avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=40&h=40&fit=crop&crop=face&auto=format&q=80",
      text: "Leo praesent quisque placerat adipiscing eget sed rutrum pharetra. Tellus id vitae arcu lobortis. Elementum eu facilibus quam pellentesque volutpat. Dictum eleifend nunc senectus"
    }
  ];

  // Animation setup with proper TypeScript types
  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <style jsx>{`
        .animate-on-scroll {
          opacity: 0;
          transition: all 0.6s ease-out;
        }
        
        .animate-left {
          transform: translateX(-50px);
        }
        
        .animate-right {
          transform: translateX(50px);
        }
        
        .animate-up {
          transform: translateY(50px);
        }
        
        .animate-visible {
          opacity: 1;
          transform: translateX(0) translateY(0);
        }
        
        .stagger-1 { transition-delay: 0.1s; }
        .stagger-2 { transition-delay: 0.2s; }
        .stagger-3 { transition-delay: 0.3s; }
        .stagger-4 { transition-delay: 0.4s; }
      `}</style>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">PentAi</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-white hover:text-purple-400 transition-colors font-medium">Home</a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">SecrtChat</a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">GenPen</a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors font-medium">Contact</a>
            </nav>
            
            <button className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-full transition-colors font-medium">
              Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight animate-on-scroll animate-up">
            Lorem ipsum dolor sit amet
            <br />
            consectetur
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto animate-on-scroll animate-up stagger-1">
            Arcu phasellus enim leo nulla tortor faucibus. Sed odio ultrices est
            vivamus mauris fames et. Sed lacus purus in tellus.
          </p>
          <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors animate-on-scroll animate-up stagger-2">
            Get Started
          </button>
        </div>
        
        {/* Supporters */}
        <div className="max-w-4xl mx-auto mt-20">
          <h3 className="text-center text-gray-400 mb-8 animate-on-scroll animate-up stagger-3">Our Supporters</h3>
          <div className="flex items-center justify-center space-x-12 opacity-60 animate-on-scroll animate-up stagger-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="text-gray-500 font-medium">Supporter-logo</div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Dashboard Preview */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-on-scroll animate-up">
              Lorem ipsum dolor sit amet
              <br />
              consectetur.
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto animate-on-scroll animate-up stagger-1">
              Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla
            </p>
          </div>
          
          <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-4 border border-gray-700 max-w-4xl mx-auto animate-on-scroll animate-up stagger-2">
            <img
              src="/Dashboard.png"
              alt="Financial Dashboard"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 text-center animate-on-scroll animate-up stagger-${i}`}>
                <div className="text-6xl font-bold text-gray-400 mb-6">23%</div>
                <p className="text-gray-400 leading-relaxed">
                  Consequat netus <span className="text-white font-semibold">consequat</span> tortor vitae
                  cursus nullam tincidunt urna. <span className="text-white font-semibold">Tristique</span> leo
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section with Lock */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll animate-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Lorem Ipsum
                <br />
                Dollar
              </h2>
              <p className="text-gray-400 mb-12 leading-relaxed">
                Consequat netus consequat tortor
                vitae cursus nullam tincidunt
                urna. Tristique leo consequat
              </p>
              
              {/* 3D Lock Image */}
              <div className="relative flex justify-center">
                <img
                  src="/lock_front.png"
                  alt="3D Security Lock"
                  className="w-48 h-48 object-contain"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 animate-on-scroll animate-right">
              {[
                { icon: Lock, label: 'Lorem Ipsum Dollar' },
                { icon: Edit3, label: 'Lorem Ipsum Dollar' },
                { icon: Shield, label: 'Lorem Ipsum Dollar' },
                { icon: AlertTriangle, label: 'Lorem Ipsum Dollar' },
                { icon: Check, label: 'Lorem Ipsum Dollar' },
                { icon: Grid3X3, label: 'Lorem Ipsum Dollar' }
              ].map((item, i) => (
                <div key={i} className={`bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-center hover:bg-gray-800/70 transition-colors stagger-${(i % 4) + 1}`}>
                  <item.icon className="w-8 h-8 text-purple-400 mx-auto mb-4" />
                  <div className="text-white font-medium text-sm">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Dashboard Images in One Row Section */}
      <section className="px-6 py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* All Dashboard Images - Complete and in One Row */}
          <div className="flex justify-center items-start gap-6 mb-20 overflow-x-auto animate-on-scroll animate-up">
            <div className="flex-shrink-0 stagger-1">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-3 border border-gray-700">
                <img
                  src="/1.png"
                  alt="Dashboard Mobile Preview"
                  className="h-auto max-w-none"
                  style={{width: 'auto'}}
                />
              </div>
            </div>
            <div className="flex-shrink-0 stagger-2">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-3 border border-gray-700">
                <img
                  src="/2.png"
                  alt="Transaction Analytics"
                  className="h-auto max-w-none"
                  style={{width: 'auto'}}
                />
              </div>
            </div>
            <div className="flex-shrink-0 stagger-3">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-3 border border-gray-700">
                <img
                  src="/3.png"
                  alt="Dashboard Feature Preview"
                  className="h-auto max-w-none"
                  style={{width: 'auto'}}
                />
              </div>
            </div>
            <div className="flex-shrink-0 stagger-4">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-3 border border-gray-700">
                <img
                  src="/4.png"
                  alt="Analytics Dashboard"
                  className="h-auto max-w-none"
                  style={{width: 'auto'}}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column */}
            <div className="space-y-8 animate-on-scroll animate-left">
              <h2 className="text-4xl font-bold">Lorem Ipsum Dollar Sed congue</h2>
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`flex items-start space-x-4 stagger-${i}`}>
                    <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-400">
                      Pellentesque odio sit sem nulla fringilla cum
                      diam morbi at. Consectetur enim nulla risus
                      elementum mattis.
                    </p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right Column */}
            <div className="space-y-8 animate-on-scroll animate-right">
              <h2 className="text-4xl font-bold">Lorem Ipsum Dollar Sed congue</h2>
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`flex items-start space-x-4 stagger-${i}`}>
                    <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-400">
                      Pellentesque odio sit sem nulla fringilla cum
                      diam morbi at. Consectetur enim nulla risus
                      elementum mattis.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Elements Background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-2 h-2 bg-gray-700 rounded-full opacity-50"></div>
            <div className="absolute top-40 right-20 w-1 h-1 bg-gray-600 rounded-full opacity-30"></div>
            <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-gray-700 rounded-full opacity-40"></div>
            <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-gray-600 rounded-full opacity-50"></div>
            <div className="absolute top-1/3 left-1/2 w-1 h-1 bg-gray-700 rounded-full opacity-30"></div>
          </div>
          
          {/* Curved Line */}
          <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 1200 200" fill="none">
              <path
                d="M0 100C200 50, 400 50, 600 100C800 150, 1000 150, 1200 100"
                stroke="rgba(75, 85, 99, 0.3)"
                strokeWidth="1"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Features Detail Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8 animate-on-scroll animate-up">Lorem ipsum dolor</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-on-scroll animate-left">
              {[
                { title: 'Feature 1', desc: 'Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla netus sollicitudin. In enim tortor sed libero velit lectus.' },
                { title: 'Feature 2', desc: 'Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla netus sollicitudin. In enim tortor sed libero velit lectus.' },
                { title: 'Feature 3', desc: 'Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla netus sollicitudin. In enim tortor sed libero velit lectus.' }
              ].map((feature, i) => (
                <div key={i} className={`border border-gray-700 rounded-lg p-6 hover:border-purple-500 transition-colors stagger-${i + 1}`}>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="relative flex justify-center animate-on-scroll animate-right">
             <div className="max-w-lg h-auto bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-3 border border-gray-700">
                <img
                  src="/Dashboard.png"
                  alt="Financial Dashboard Preview"
                  className="w-full h-auto rounded object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 animate-on-scroll animate-up">
            Tons of others love using PentAi.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, i) => (
              <div key={i} className={`bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-left animate-on-scroll animate-up stagger-${(i % 4) + 1}`}>
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="font-semibold">{testimonial.name}</div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {testimonial.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 animate-on-scroll animate-up">
            Ready to get started?
          </h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-on-scroll animate-up stagger-1">
            Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla netus sollicitudin. In enim tortor sed
            libero velit lectus. Egestas facilisi neque a arcu vitae dignissim. Sit lobortis orci risus volutpat eu habitasse.
          </p>
          <button className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-full font-semibold transition-colors animate-on-scroll animate-up stagger-2">
            Book a demo
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-16 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center animate-on-scroll animate-up">
            <div className="flex items-center space-x-2 mb-8 md:mb-0">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">PentAi.</span>
            </div>
            
            <div className="flex items-center space-x-6">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-gray-800 animate-on-scroll animate-up stagger-1">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              Realised by <span className="underline">A NEW WEB ORDER.</span>
            </div>
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 by PentAi. All rights are reserved.
            </div>
            <div className="flex items-center space-x-6 text-gray-400 text-sm">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PentAiLanding;