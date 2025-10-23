import React, { useState, useMemo } from 'react';
import { mockPublications } from '../mockData';
import { ExternalLink, FileText, Code, Database, Search } from 'lucide-react';

const Publications = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');

  // Get unique years
  const years = useMemo(() => {
    const uniqueYears = [...new Set(mockPublications.map(pub => pub.year))];
    return uniqueYears.sort((a, b) => b - a);
  }, []);

  // Filter publications
  const filteredPublications = useMemo(() => {
    return mockPublications.filter(pub => {
      const matchesSearch = searchTerm === '' || 
        pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pub.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pub.venue.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesYear = selectedYear === 'all' || pub.year.toString() === selectedYear;
      
      return matchesSearch && matchesYear;
    });
  }, [searchTerm, selectedYear]);

  // Group by year
  const publicationsByYear = useMemo(() => {
    const grouped = {};
    filteredPublications.forEach(pub => {
      if (!grouped[pub.year]) {
        grouped[pub.year] = [];
      }
      grouped[pub.year].push(pub);
    });
    return grouped;
  }, [filteredPublications]);

  return (
    <div className="min-h-screen pt-16">
      <section className="max-w-5xl mx-auto px-6 lg:px-12 py-24">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-black mb-4">Publications</h1>
          <div className="w-20 h-1 bg-[#215CAF]"></div>
          <p className="text-lg text-gray-600 mt-6">
            Peer-reviewed publications on geophysical imaging, inverse problems, and machine learning applications.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search publications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#215CAF] focus:border-transparent"
            />
          </div>

          {/* Year Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedYear('all')}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                selectedYear === 'all'
                  ? 'bg-[#215CAF] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Years
            </button>
            {years.map(year => (
              <button
                key={year}
                onClick={() => setSelectedYear(year.toString())}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  selectedYear === year.toString()
                    ? 'bg-[#215CAF] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Publications List */}
        <div className="space-y-12">
          {Object.keys(publicationsByYear)
            .sort((a, b) => b - a)
            .map(year => (
              <div key={year}>
                <h2 className="text-3xl font-bold text-black mb-6">{year}</h2>
                <div className="space-y-6">
                  {publicationsByYear[year].map(pub => (
                    <div
                      key={pub.id}
                      className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                    >
                      <h3 className="text-xl font-semibold text-black mb-2 leading-tight">
                        <a
                          href={pub.publisherUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-black hover:text-[#215CAF] transition-colors"
                        >
                          {pub.title}
                        </a>
                      </h3>
                      <p className="text-gray-600 mb-2">{pub.authors}</p>
                      <p className="text-gray-500 text-sm mb-4">
                        <em>{pub.venue}</em>, {pub.year}
                      </p>
                      
                      {/* Badges */}
                      <div className="flex flex-wrap gap-2">
                        {pub.pdfUrl && (
                          <a
                            href={pub.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded hover:bg-green-200 transition-colors"
                          >
                            <FileText size={14} className="mr-1" />
                            PDF
                          </a>
                        )}
                        {pub.codeUrl && (
                          <a
                            href={pub.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded hover:bg-blue-200 transition-colors"
                          >
                            <Code size={14} className="mr-1" />
                            Code
                          </a>
                        )}
                        {pub.dataUrl && (
                          <a
                            href={pub.dataUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded hover:bg-purple-200 transition-colors"
                          >
                            <Database size={14} className="mr-1" />
                            Data
                          </a>
                        )}
                        <a
                          href={pub.publisherUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded hover:bg-gray-200 transition-colors"
                        >
                          <ExternalLink size={14} className="mr-1" />
                          Publisher
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>

        {/* No Results */}
        {filteredPublications.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No publications found matching your criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Publications;