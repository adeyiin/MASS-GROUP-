import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, ArrowRight } from 'lucide-react';
import { BLOGS } from '../constants';

const BlogDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // For this specific design request, we are primarily rendering the "Mastering Scale" content
  // regardless of ID if it matches, but for functionality we'll look it up.
  // The content below is hardcoded to match the screenshot "Mastering Scale" article.
  const blog = BLOGS.find(b => b.id === id) || BLOGS[0];

  // Related Articles (excluding current)
  const relatedArticles = BLOGS.filter(b => b.id !== id).slice(0, 3);

  return (
    <div className="flex flex-col font-sans bg-white">
      
      {/* Hero Section */}
      <section className="relative h-[35vh] w-full bg-neutral-900 flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558442074-3c19857bc1d7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 blur-[2px]"></div>
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Back Button */}
        <button 
           onClick={() => navigate(-1)} 
           className="absolute top-8 left-8 z-20 text-white hover:text-red-500 transition-colors p-2 bg-white/10 rounded-full"
        >
           <ArrowLeft size={24} />
        </button>

        {/* Title */}
        <div className="relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white">Article Detail Page</h1>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-5xl">
          
          {/* Article Header Info */}
          <div className="mb-8">
             <div className="flex items-center gap-6 text-xs text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                   <Calendar size={14} className="text-[#8B0000]" />
                   <span>{blog.date}</span>
                </div>
                <div className="flex items-center gap-2">
                   <User size={14} className="text-[#8B0000]" />
                   <span>Mass Group Team</span>
                </div>
             </div>
             
             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-6">
                {blog.title}
             </h2>

             {/* Intro Text */}
             <div className="space-y-4 text-gray-600 text-sm leading-relaxed mb-10">
                <p>
                   Architectural model making is both an art and a science, requiring meticulous attention to detail, advanced technical skills, and a deep understanding of architectural principles. At Mass Group, we've spent over three decades perfecting our craft, transforming architectural visions into tangible, precise scale models.
                </p>
                <p>
                   In this guide, we'll explore the fundamental techniques and processes that define professional architectural model making, offering insights drawn from our extensive experience creating award-winning models.
                </p>
             </div>
          </div>

          {/* Section: Understanding Scale */}
          <div className="mb-10">
             <h3 className="text-2xl font-bold text-gray-800 mb-4">Understanding Scale and Proportion</h3>
             <p className="text-gray-600 text-sm leading-relaxed mb-6">
               The foundation of exceptional model making lies in mastering scale. Whether working at 1:100, 1:200, or larger scales, every element must be proportionally accurate to ensure the model faithfully represents the architectural design. This precision extends beyond mere measurements—it encompasses the relationships between spaces, the rhythm of façade elements, and the overall massing of the structure.
             </p>

             {/* Key Principle Box */}
             <div className="bg-[#fff5f5] border-l-4 border-[#8B0000] p-6 rounded-r-lg mb-8">
                <h4 className="text-[#8B0000] font-bold text-sm mb-2">Key Principle</h4>
                <p className="text-xs text-gray-600 italic">
                   Always verify your scale calculations multiple times before cutting materials. A single miscalculation at the beginning can compound throughout the project, resulting in misaligned elements and wasted materials.
                </p>
             </div>

             {/* Article Image */}
             <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg mb-10">
                <img src={blog.image} alt="Architectural Model Detail" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
             </div>
          </div>

          {/* Section: Material Selection */}
          <div className="mb-10">
             <h3 className="text-2xl font-bold text-gray-800 mb-4">Material Selection and Innovation</h3>
             <p className="text-gray-600 text-sm leading-relaxed mb-8">
                The choice of materials dramatically impacts both the appearance and durability of architectural models. Modern model making has evolved beyond traditional materials, embracing a diverse palette including acrylic, wood, metals, and advanced composites.
             </p>

             {/* Essential Materials Grid */}
             <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-900 mb-6">Essential Materials</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {[
                      {
                         title: "Acrylic & Plexiglass",
                         desc: "Perfect for glazing, water features, and modern façades. Available in clear, frosted, and tinted varieties."
                      },
                      {
                         title: "Basswood & Hardwoods",
                         desc: "Ideal for structural elements, cladding, and fine details. Excellent machinability and natural aesthetic."
                      },
                      {
                         title: "Metals & Alloys",
                         desc: "Brass, aluminum, and stainless steel for structural components and architectural details."
                      }
                   ].map((item, idx) => (
                      <div key={idx} className="border border-red-100 rounded-lg p-6 hover:shadow-md transition-shadow bg-white">
                         <h5 className="font-bold text-[#8B0000] text-sm mb-3">{item.title}</h5>
                         <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

           {/* Section: The Process */}
           <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-8">The Process: From Concept to Completion</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                 Every successful architectural model follows a systematic process that ensures accuracy, efficiency, and quality. Our workflow has been refined over thousands of projects to deliver consistent excellence.
              </p>

              <div className="space-y-6">
                 {[
                    { title: "Design Analysis & Planning", desc: "Review architectural drawings, establish scale, identify key features, and plan materials and techniques." },
                    { title: "Digital Preparation", desc: "Create detailed cutting files, 3D print designs, and fabrication templates using advanced CAD software." },
                    { title: "Component Fabrication", desc: "Produce all model elements through laser cutting, CNC machining, 3D printing, and precision handcrafting." },
                    { title: "Assembly & Integration", desc: "Carefully assemble components, integrate lighting systems, and install landscaping and context elements." },
                    { title: "Finishing & Quality Control", desc: "Apply surface treatments, conduct thorough quality inspections, and make final refinements." }
                 ].map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                       <div className="w-8 h-8 rounded-full bg-[#8B0000] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-md">
                          {idx + 1}
                       </div>
                       <div>
                          <h5 className="font-bold text-gray-900 text-sm mb-1">{step.title}</h5>
                          <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

        </div>
      </section>

      {/* Related Articles */}
      <section className="py-20 bg-[#fff5f5]">
         <div className="container mx-auto px-6">
             <div className="text-center mb-12">
               <h3 className="text-2xl font-bold text-gray-900 inline-block border-b-4 border-[#8B0000] pb-1">Related Articles</h3>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {relatedArticles.map((article) => (
                  <article key={article.id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all">
                     <div className="h-48 overflow-hidden">
                        <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                     </div>
                     <div className="p-5">
                        <div className="flex items-center gap-2 mb-3">
                           <span className="px-2 py-0.5 bg-[#fff0f0] text-[#D00000] text-[10px] font-bold uppercase rounded-sm">{article.category}</span>
                           <span className="text-[10px] text-gray-400">{article.date}</span>
                        </div>
                        <h4 className="font-bold text-gray-900 text-sm mb-2 leading-snug line-clamp-2 group-hover:text-[#D00000] transition-colors">
                           {article.title}
                        </h4>
                     </div>
                  </article>
                ))}
             </div>
         </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-white relative overflow-hidden">
         {/* Diagonal Pattern Background */}
         <div className="absolute inset-0 pointer-events-none opacity-5">
             <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-black to-transparent transform rotate-12 translate-x-1/3 -translate-y-1/3"></div>
             <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-black to-transparent transform rotate-12 -translate-x-1/3 translate-y-1/3"></div>
         </div>

         <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Stay Updated with Our Latest Insights</h2>
            <p className="text-gray-500 mb-8 max-w-lg mx-auto text-sm">
               Subscribe to our newsletter for expert tips and architecture trends
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xl mx-auto">
               <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-red-600 text-sm shadow-sm"
               />
               <button className="w-full sm:w-auto px-8 py-3 bg-[#580000] text-white font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#3d0000] transition-colors shadow-md">
                  Subscribe
               </button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default BlogDetails;