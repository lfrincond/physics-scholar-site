import React from 'react';
import { personalInfo } from '../mockData';
import { Download } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="max-w-4xl mx-auto px-6 lg:px-12 py-24">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-black mb-4">About</h1>
          <div className="w-20 h-1 bg-[#215CAF]"></div>
        </div>

        {/* Bio */}
        <div className="space-y-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>

          {/* CV Download */}
          <div className="pt-8">
            <button className="inline-flex items-center px-8 py-3 bg-[#215CAF] text-white font-semibold rounded-md hover:bg-black transition-colors">
              <Download size={20} className="mr-2" />
              Download CV
            </button>
          </div>

          {/* Education & Experience Placeholder */}
          <div className="pt-12 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-black mb-4">Education</h2>
              <div className="space-y-4">
                <div className="border-l-2 border-[#215CAF] pl-4">
                  <p className="font-semibold text-black">Ph.D. in Geophysics</p>
                  <p className="text-gray-600">University Name, Year</p>
                </div>
                <div className="border-l-2 border-gray-300 pl-4">
                  <p className="font-semibold text-black">M.Sc. in Geophysics</p>
                  <p className="text-gray-600">University Name, Year</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-black mb-4">Current Position</h2>
              <div className="border-l-2 border-[#215CAF] pl-4">
                <p className="font-semibold text-black">Researcher/Position Title</p>
                <p className="text-gray-600">Institution Name</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;