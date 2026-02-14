"use client";
import { Code2, Smartphone, Bot, Megaphone, Server, TrendingUp } from "lucide-react";

export default function Services() {
  const services = [
    { title: "AI Integrated Web Solutions", desc: "Smart E-commerce platforms and ERP systems built with Next.js, powered by AI for data-driven decisions.", icon: <Code2 className="w-10 h-10 text-brand-cyan" /> },
    { title: "Mobile App Development", desc: "Native and cross-platform mobile apps designed to grow your business and engage customers directly.", icon: <Smartphone className="w-10 h-10 text-brand-cyan" /> },
    { title: "Custom Software Development", desc: "Tailor-made software solutions to streamline your unique business processes and increase efficiency.", icon: <Server className="w-10 h-10 text-brand-cyan" /> },
    { title: "AI & Machine Learning", desc: "Integrate predictive models, chatbots, and automation into your existing systems to stay ahead of the competition.", icon: <Bot className="w-10 h-10 text-brand-cyan" /> },
    { title: "Social Media Integration", desc: "Seamlessly connect your website with Facebook, Instagram, and LinkedIn to boost your marketing reach.", icon: <Megaphone className="w-10 h-10 text-brand-cyan" /> },
    { title: "Business Growth Strategies", desc: "Data-driven insights and digital tools specifically designed to scale your startup effectively.", icon: <TrendingUp className="w-10 h-10 text-brand-cyan" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center mb-20">
        <h2 className="text-brand-navy font-bold text-3xl md:text-5xl mb-4">Our Services</h2>
        <div className="w-24 h-1 bg-brand-cyan mx-auto rounded-full mb-6"></div>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
          High-end technology solutions engineered to transform your ideas into market-leading products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="group relative bg-white/40 backdrop-blur-xl border border-white/60 p-8 rounded-3xl shadow-xl hover:shadow-cyan-500/20 hover:border-brand-cyan/40 transition-all duration-500 transform hover:-translate-y-2"
          >
            {/* Corner Decorative Element */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-cyan/5 rounded-bl-[100px] -z-10 transition-all group-hover:bg-brand-cyan/15"></div>
            
            {/* Icon Container */}
            <div className="mb-8 p-5 bg-brand-navy/5 rounded-2xl inline-block group-hover:bg-brand-navy group-hover:rotate-[360deg] transition-all duration-700">
              <div className="group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-brand-navy mb-4 group-hover:text-brand-primary transition-colors">
              {service.title}
            </h3>
            
            <p className="text-gray-700 leading-relaxed font-medium">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}