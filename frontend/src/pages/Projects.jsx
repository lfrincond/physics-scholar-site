import React from 'react';
import { projects } from '../mockData';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="max-w-6xl mx-auto px-6 lg:px-12 py-24">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-black mb-4">Projects</h1>
          <div className="w-20 h-1 bg-[#215CAF]"></div>
          <p className="text-lg text-gray-600 mt-6">
            Open-source tools and research software for geophysical imaging and scientific computing.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-xl hover:border-[#215CAF] transition-all duration-200"
            >
              <h3 className="text-2xl font-bold text-black mb-3">{project.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {project.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[#215CAF] hover:text-black font-semibold transition-colors"
              >
                Read more
                <ExternalLink size={16} className="ml-2" />
              </a>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8 lg:p-12 text-center">
          <h2 className="text-2xl font-bold text-black mb-4">Open Source Contributions</h2>
          <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            All projects are open-source and available on GitHub. Contributions and collaborations are welcome.
          </p>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 bg-[#215CAF] text-white font-semibold rounded-md hover:bg-black transition-colors"
          >
            View on GitHub
            <ExternalLink size={18} className="ml-2" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Projects;