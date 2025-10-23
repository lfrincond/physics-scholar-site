import React from 'react';
import { researchAreas } from '../mockData';
import { ExternalLink } from 'lucide-react';

const Research = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-black mb-4">Research</h1>
          <div className="w-20 h-1 bg-[#215CAF]"></div>
          <p className="text-lg text-gray-600 mt-6 max-w-3xl">
            My research focuses on developing advanced computational methods for subsurface imaging, 
            combining geophysical inverse problems with modern machine learning techniques.
          </p>
        </div>

        {/* Research Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchAreas.map((area) => (
            <div
              key={area.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-[#215CAF] transition-all duration-200"
            >
              <h3 className="text-xl font-bold text-black mb-3">{area.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {area.description}
              </p>
              {area.relatedPapers.length > 0 && (
                <div className="flex items-center text-sm text-[#215CAF] hover:text-black transition-colors">
                  <ExternalLink size={14} className="mr-1" />
                  <span className="font-medium">
                    {area.relatedPapers.length} related publication{area.relatedPapers.length > 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Research Statement */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8 lg:p-12">
          <h2 className="text-2xl font-bold text-black mb-4">Research Philosophy</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            I believe in bridging traditional geophysical methods with modern computational tools. 
            By leveraging automatic differentiation, physics-informed neural networks, and joint inversion techniques, 
            we can push the boundaries of subsurface imaging while maintaining physical interpretability.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Research;