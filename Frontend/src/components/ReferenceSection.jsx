
import React, { useState } from "react";

const ReferenceSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  const websites = [
    {
      name: "Google Scholar",
      url: "https://scholar.google.com",
      description: "Search academic papers, theses, books, and articles."
    },
    {
      name: "IEEE Xplore",
      url: "https://ieeexplore.ieee.org",
      description: "Access IEEE journals, conferences, and standards."
    },
    {
      name: "ResearchGate",
      url: "https://www.researchgate.net",
      description: "Connect with researchers and access papers."
    },
  ];

  return (
    <div className="max-w-2xl mx-auto mt-10">
      {/* Main Component */}
      <div
        className="relative p-6 bg-white rounded-xl shadow-md cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <h2 className="text-2xl font-bold text-black">Research & Reference Websites</h2>

        {/* Hovered Content */}
        {isHovered && (
          <div className="mt-4 bg-gray-50 p-4 rounded-xl shadow-inner">
            <p className="mb-4 text-gray-700">
              Access papers, books, references. Essential for academics, research, and learning new tech concepts.
            </p>
            <ul className="space-y-3">
              {websites.map((site, index) => (
                <li key={index} className="relative group">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-black cursor-pointer relative z-10"
                  >
                    {site.name}
                  </a>
                  {/* Tooltip above website */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {site.description}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReferenceSection;
