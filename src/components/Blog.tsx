import React, { useState } from 'react';
import { Calendar, ArrowRight, FileText, AlertCircle, Info, X } from 'lucide-react';

const blogPosts = [
  {
    title: "Know Your Rights: What to Do When Your Landlord Won't Fix Mold",
    excerpt: "Mold can cause serious health problems. Learn your legal rights and the steps you can take to force your landlord to address this dangerous condition.",
    content: "Full article: Mold can cause severe respiratory issues and landlords are legally obligated to fix it. Tenants have the right to demand timely repairs under California Civil Code §1941.1...",
    date: "March 15, 2024",
    category: "Habitability",
    readTime: "5 min read",
    icon: AlertCircle,
    color: "bg-red-50 text-red-600"
  },
  {
    title: "Understanding California's New Rent Control Laws",
    excerpt: "Recent changes to rent control regulations affect millions of tenants. Here's what you need to know about your protections and rights.",
    content: "Full article: In January 2024, California strengthened rent control by limiting increases to 5% plus inflation per year. This protects tenants from unjustified spikes in housing costs...",
    date: "March 10, 2024",
    category: "Rent Control",
    readTime: "7 min read",
    icon: FileText,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Illegal Eviction: How to Fight Back",
    excerpt: "Being illegally evicted is traumatic and costly. Learn the warning signs and immediate steps to protect yourself and your family.",
    content: "Full article: Illegal eviction often happens when landlords change locks, shut off utilities, or harass tenants. Tenants can file a wrongful eviction claim and may recover damages...",
    date: "March 5, 2024",
    category: "Eviction Defense",
    readTime: "6 min read",
    icon: Info,
    color: "bg-green-50 text-green-600"
  }
];

const categories = [
  "All Articles",
  "Habitability",
  "Eviction Defense", 
  "Landlord Harassment",
  "Rent Control",
  "Security Deposits",
  "Fair Housing"
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Articles");
  const [activePost, setActivePost] = useState<any | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // filter posts
  const filteredPosts =
    selectedCategory === "All Articles"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  const handleSubscribe = () => {
    if (!email.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section id="blog" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-[#282d3a] mb-4">
            Know Your <span className="text-[#fcbe51]">Tenant Rights</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with our latest articles, guides, and updates on California tenant law. 
            Knowledge is power—and we're here to empower you.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
                selectedCategory === category
                  ? "bg-[#fcbe51] text-[#282d3a] shadow-md"
                  : "bg-white text-gray-600 hover:bg-[#fcbe51] hover:text-[#282d3a] shadow-sm hover:shadow-md"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Articles */}
        <div className="grid lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => {
            const IconComponent = post.icon;
            return (
              <article
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${post.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                      </div>
                      <div className="text-xs text-gray-400">{post.readTime}</div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <span className="inline-block bg-[#fcbe51]/20 text-[#282d3a] px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#282d3a] mb-4 group-hover:text-[#fcbe51] transition-colors duration-300 leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  <button
                    onClick={() => setActivePost(post)}
                    className="text-[#fcbe51] font-semibold hover:text-[#e6a845] transition-colors duration-300 group-hover:translate-x-2 transform inline-flex items-center"
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-[#282d3a] p-8 rounded-xl mt-16 text-center animate-fade-in">
          <h3 className="text-2xl font-bold text-white mb-4">Stay Updated on Tenant Rights</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Get our latest articles, legal updates, and tenant protection tips delivered to your inbox.
          </p>
          {subscribed ? (
            <p className="text-green-400 font-semibold">✅ Thanks for subscribing!</p>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent outline-none"
              />
              <button
                onClick={handleSubscribe}
                className="bg-[#fcbe51] text-[#282d3a] px-6 py-3 rounded-lg font-semibold hover:bg-[#e6a845] transition-colors duration-300 shadow-md hover:shadow-lg"
              >
                Subscribe
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Full Article */}
      {activePost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white max-w-2xl w-full p-8 rounded-xl shadow-lg relative">
            <button
              onClick={() => setActivePost(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="text-2xl font-bold text-[#282d3a] mb-4">{activePost.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{activePost.date} • {activePost.readTime}</p>
            <p className="text-gray-700 leading-relaxed">{activePost.content}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
