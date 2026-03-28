import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-white pt-20">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full mb-8 animate-fade-in">
              <Sparkles size={18} />
              <span className="text-sm font-medium">An All Women-Led Creative Agency</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight animate-slide-up">
              We Create Content
              <br />
              <span className="bg-gradient-to-r from-green-600 to-pink-600 bg-clip-text text-transparent">
                That Moves Brands
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed animate-slide-up animation-delay-200">
              Creative strategies for remarkable & stand out social media presence. We're a full stack social media marketing firm offering inventive, creative solutions with core services anchored around digital strategy, content creation, and brand management.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 animate-slide-up animation-delay-400">
              <a
                href="#services"
                className="group bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2 text-lg font-medium"
              >
                <span>Our Services</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a
                href="#contact"
                className="group bg-white text-gray-900 px-8 py-4 rounded-full border-2 border-pink-600 hover:bg-pink-600 hover:text-white transition-all duration-300 hover:shadow-2xl hover:scale-105 flex items-center space-x-2 text-lg font-medium"
              >
                <span>Get Started</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
            </div>
          </div>

          <div className="hidden md:flex justify-center items-center">
            <img
              src="/banner-image-1-1.png"
              alt="Creative workspace"
              className="w-full h-auto max-w-md object-cover rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
