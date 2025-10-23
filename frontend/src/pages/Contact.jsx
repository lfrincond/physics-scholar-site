import React, { useState } from 'react';
import { personalInfo } from '../mockData';
import { Mail, ExternalLink, Github, Linkedin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // This will be connected to backend later
    console.log('Form submitted:', formData);
    alert('Message functionality will be added soon!');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="max-w-4xl mx-auto px-6 lg:px-12 py-24">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-black mb-4">Contact</h1>
          <div className="w-20 h-1 bg-[#215CAF]"></div>
          <p className="text-lg text-gray-600 mt-6">
            Interested in collaboration, research opportunities, or have questions? Feel free to reach out.
          </p>
        </div>

        {/* Contact Info */}
        <div className="mb-12 space-y-6">
          <div className="flex items-center space-x-4">
            <Mail size={24} className="text-[#215CAF]" />
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-lg text-[#215CAF] hover:text-black transition-colors"
            >
              {personalInfo.email}
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6 pt-4">
            <a
              href={personalInfo.social.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-700 hover:text-[#215CAF] transition-colors"
            >
              <ExternalLink size={20} />
              <span>Google Scholar</span>
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-700 hover:text-[#215CAF] transition-colors"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-700 hover:text-[#215CAF] transition-colors"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-black mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-black mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#215CAF] focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-black mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#215CAF] focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-black mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#215CAF] focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-black mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#215CAF] focus:border-transparent resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-[#215CAF] text-white font-semibold rounded-md hover:bg-black transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;