import React from 'react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../mockData';

const Home = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-black leading-tight">
                {personalInfo.name}
              </h1>
              <p className="text-2xl lg:text-3xl font-semibold text-[#215CAF]">
                {personalInfo.title}
              </p>
              <p className="text-lg text-gray-600">
                {personalInfo.subtitle}
              </p>
            </div>
            
            <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
              {personalInfo.mission}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/publications"
                className="px-8 py-3 bg-[#215CAF] text-white font-semibold rounded-md hover:bg-black transition-colors"
              >
                Publications
              </Link>
              <Link
                to="/projects"
                className="px-8 py-3 border border-black text-black font-semibold rounded-md hover:bg-black hover:text-white transition-colors"
              >
                Projects
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3 border border-black text-black font-semibold rounded-md hover:bg-black hover:text-white transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Right Column - Portrait */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gray-200 overflow-hidden shadow-lg">
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-6xl font-bold">
                FR
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-black">Research Focus</h3>
              <p className="text-gray-600">
                Full-waveform inversion, electrical resistivity tomography, and joint inversion methods.
              </p>
              <Link to="/research" className="text-[#215CAF] hover:text-black font-medium inline-block mt-2">
                Learn more →
              </Link>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-black">Publications</h3>
              <p className="text-gray-600">
                Peer-reviewed articles on geophysical imaging, ML methods, and inverse problems.
              </p>
              <Link to="/publications" className="text-[#215CAF] hover:text-black font-medium inline-block mt-2">
                View all →
              </Link>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-black">Open Source</h3>
              <p className="text-gray-600">
                PyTorch-based tools for geophysical inversion and scientific computing.
              </p>
              <Link to="/projects" className="text-[#215CAF] hover:text-black font-medium inline-block mt-2">
                Explore projects →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;