import { CheckCircle } from 'lucide-react';

const pricingData = [
  {
    category: 'Social Media Management',
    items: [
      {
        name: 'SMM in Your Pocket (Box A)',
        price: '$1,555',
        period: '/month',
        features: [
          '25 Social Media content & graphics',
          'Weekly Meetings',
          'Posting on Social Media',
          'Hashtag Research & Engagement',
          'Monthly Content Calendar',
          'Monthly Performance Analytics',
          'Reels, TikTok Videos, 59-Sec Videos',
          'Strategy & Hashtag Research Package'
        ],
        highlight: false
      },
      {
        name: 'Best for Visibility Boost (Box B)',
        price: '$777',
        period: '/month',
        features: [
          '12X Social Media content creation',
          'Monthly Meeting',
          'Posting on Social Media',
          'Hashtag Research & Engagement',
          'Monthly Content Calendar',
          'Monthly Performance Analytics',
          'Reels, TikTok Videos, Short Videos',
          'Strategy & Hashtag Package'
        ],
        highlight: true
      },
      {
        name: 'Your Content Creation Squad (Box C)',
        price: '$333',
        period: '/month',
        features: [
          '12 Social Media content & graphics',
          '30-Sec Short Video (2 per month)',
          'Monthly Meeting',
          'Monthly Content Calendar',
          'Free Stock Photo Library Access',
          'Customizable to your needs',
          'Entry-level package',
          'Perfect for startups'
        ],
        highlight: false
      }
    ]
  },
  {
    category: 'Email Marketing & Coaching',
    items: [
      {
        name: 'Email Marketing (Box D)',
        price: '$100-$250',
        period: '/newsletter',
        features: [
          'Email Marketing Setup & Management',
          'Industry-specific Expert Advice',
          'Strategy & Content Creation',
          'Custom Branded Campaigns',
          'Monthly Meeting',
          'Free Stock Photo Library',
          'Full automation support',
          'Performance tracking'
        ],
        highlight: false
      },
      {
        name: 'Social Media Coaching (Box E)',
        price: '$250',
        period: '/session',
        features: [
          '90-Minute Intensive One-on-One',
          'Pick Your Course Focus',
          'Social Media Strategy for Business',
          'Industry-specific Training',
          'Email Marketing Training',
          'Local Marketing Training',
          'Customized Courses Available',
          'Perfect for action takers'
        ],
        highlight: false
      },
      {
        name: 'Staff Training (Box F)',
        price: '$800',
        period: '/program',
        features: [
          '8 Hours over 4 Weeks',
          'In-person or Online',
          'Train up to 4 Staff Members',
          '9 Comprehensive Courses',
          'Design & Creativity Training',
          'Social Media Analytics',
          'Weekly Support',
          'Channel-specific tips & tricks'
        ],
        highlight: true
      }
    ]
  },
  {
    category: 'Web & Local Marketing',
    items: [
      {
        name: 'Website Content & Design (Box G)',
        price: '$1,000',
        period: '/project',
        features: [
          'Theme Research & Industry Trends',
          'Wireframing & Layout Creation',
          'Developer Collaboration',
          'Copywriting & Web Content',
          'Copywriting for 6 Pages',
          'Images Search & Management',
          'Full Coordination',
          'SEO-friendly approach'
        ],
        highlight: false
      },
      {
        name: 'Google My Business Management (Box H)',
        price: '$500-$750',
        period: '/month',
        features: [
          'Dedicated Manager/Expert',
          'Expert Optimization',
          'Weekly Google Posting',
          'Photo/Video Updates',
          'Targeted Keywords',
          'Weekly Monitoring & Spam Fighting',
          'Performance Reporting',
          'Local visibility boost'
        ],
        highlight: false
      }
    ]
  },
  {
    category: 'Add-On Services',
    items: [
      {
        name: 'Professional Services',
        price: 'Custom',
        period: 'pricing',
        features: [
          'Shot on Phone Photography - from $250',
          'Professional Photography - from $500',
          'Professional Videography - from $1,500',
          'Topic Research & Writing - $45/hour',
          'Video Creation & Editing - $45/hour',
          'Webinar Facilitation - $45/hour',
          'Instagram Engagement - $500/month',
          'Translation Services - $25/hour'
        ],
        highlight: false
      },
      {
        name: 'Branding & Development',
        price: 'Custom',
        period: 'pricing',
        features: [
          'Branding & Logos',
          'Website Creation & Development',
          'Influencer Marketing',
          'Custom Digital Marketing Services',
          'Per project customization',
          'Industry expertise included',
          'Results-driven approach',
          'Contact for detailed quote'
        ],
        highlight: false
      }
    ]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Transparent Pricing
            <br />
            <span className="bg-gradient-to-r from-green-600 to-pink-600 bg-clip-text text-transparent">
              For Every Budget
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our flexible packages or customize a solution tailored to your specific needs. Free 1-hour consultation for industry-specific goals.
          </p>
        </div>

        {pricingData.map((category, idx) => (
          <div key={idx} className="mb-20">
            <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center md:text-left">
              {category.category}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item, i) => (
                <div
                  key={i}
                  className={`relative rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                    item.highlight
                      ? 'bg-gradient-to-br from-green-600 to-green-700 text-white shadow-2xl ring-2 ring-green-400 md:scale-105'
                      : 'bg-white border-2 border-gray-200 hover:border-green-400 text-gray-900'
                  }`}
                >
                  {item.highlight && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-pink-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                        MOST POPULAR
                      </span>
                    </div>
                  )}

                  <div className="p-8">
                    <h4 className={`text-xl font-bold mb-4 ${item.highlight ? 'text-white' : 'text-gray-900'}`}>
                      {item.name}
                    </h4>

                    <div className="mb-8">
                      <div className={`text-4xl font-bold ${item.highlight ? 'text-white' : 'text-green-600'}`}>
                        {item.price}
                      </div>
                      <div className={`text-sm mt-2 ${item.highlight ? 'text-green-100' : 'text-gray-600'}`}>
                        {item.period}
                      </div>
                    </div>

                    <button
                      className={`w-full py-3 rounded-lg font-semibold mb-8 transition-all duration-300 ${
                        item.highlight
                          ? 'bg-white text-green-600 hover:bg-gray-100'
                          : 'bg-green-600 text-white hover:bg-green-700'
                      }`}
                    >
                      Get Started
                    </button>

                    <div className="space-y-4">
                      {item.features.map((feature, fi) => (
                        <div key={fi} className="flex items-start space-x-3">
                          <CheckCircle
                            size={20}
                            className={`flex-shrink-0 mt-0.5 ${
                              item.highlight ? 'text-green-200' : 'text-green-600'
                            }`}
                          />
                          <span
                            className={`text-sm leading-relaxed ${
                              item.highlight ? 'text-green-50' : 'text-gray-700'
                            }`}
                          >
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-20 bg-gradient-to-r from-green-50 to-pink-50 rounded-2xl p-12 text-center border-2 border-green-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Transform Your Brand?</h3>
          <p className="text-lg text-gray-600 mb-8">
            Schedule a free consultation to discuss your goals and find the perfect package for your needs.
          </p>
          <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300">
            Schedule Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
