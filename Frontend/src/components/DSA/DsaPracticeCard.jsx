import React, { useState, useEffect } from "react";
import { ChevronRight, Star } from "lucide-react";

const sitesData = {
  main: {
    name: "LeetCode",
    tagline: "Sharpen your problem-solving skills",
    url: "https://leetcode.com",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
    color: "#FFA116"
  },
  similar: [
    {
      name: "LeetCode",
      url: "https://leetcode.com",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
      color: "#FFA116"
    },
    {
      name: "Codeforces",
      url: "https://codeforces.com",
      logo: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/codeforces.svg",
      color: "#1F8ACB"
    },
    {
      name: "CodeChef",
      url: "https://www.codechef.com",
      logo: "https://avatars.githubusercontent.com/u/11960354?s=200&v=4",
      color: "#5B4638"
    },
    {
      name: "HackerRank",
      url: "https://www.hackerrank.com",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/65/HackerRank_logo.png",
      color: "#2EC866"
    }
  ],
  more: [
    { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org", color: "#0F9D58" },
    { name: "InterviewBit", url: "https://www.interviewbit.com", color: "#0066FF" },
    { name: "AtCoder", url: "https://atcoder.jp", color: "#222222" },
    { name: "SPOJ", url: "https://www.spoj.com", color: "#FF6600" }
  ]
};

export default function DsaPracticeCard() {
  const [hover, setHover] = useState(false);
  const [showMore, setShowMore] = useState(false);

  // Load mainSite from localStorage or fallback to default
  const [mainSite, setMainSite] = useState(() => {
    try {
      const saved = localStorage.getItem("mainSite");
      return saved ? JSON.parse(saved) : sitesData.main;
    } catch (err) {
      console.error("Failed to load mainSite from localStorage", err);
      return sitesData.main;
    }
  });

  // Save mainSite to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("mainSite", JSON.stringify(mainSite));
    } catch (err) {
      console.error("Failed to save mainSite to localStorage", err);
    }
  }, [mainSite]);

  const makeMain = (site) => {
    setMainSite(site);
  };

  const isMain = (site) => mainSite.name === site.name;

  return (
    <div
      className="p-6 bg-gradient-to-br from-white to-gray-50 shadow-md rounded-2xl w-80 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setShowMore(false);
      }}
    >
      {/* Main Section */}
      <a href={mainSite.url} target="_blank" rel="noopener noreferrer">
        <img
          src={mainSite.logo}
          alt={mainSite.name}
          className="w-16 h-16 mx-auto mb-3 drop-shadow-sm"
        />
        <h2 className="text-xl font-semibold text-gray-800">{mainSite.name}</h2>
        <p className="text-sm text-gray-500 mt-1 italic">
          {mainSite.tagline || "Sharpen your problem-solving skills"}
        </p>
      </a>

      {/* Hover Content */}
      {hover && (
        <div className="mt-5 transition-all duration-300">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Also explore</h3>
          <div className="flex justify-center gap-3">
            {sitesData.similar.map((site) => (
              <div key={site.name} className="relative group">
                <a href={site.url} target="_blank" rel="noopener noreferrer">
                  <img
                    src={site.logo}
                    alt={site.name}
                    className="w-10 h-10 rounded-full border bg-white p-1 hover:scale-110 transition"
                  />
                </a>
                <button
                  onClick={() => makeMain(site)}
                  className="absolute -top-2 -right-2 bg-white shadow rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  title="Make Main"
                >
                  <Star
                    size={14}
                    className="text-yellow-500"
                    fill={isMain(site) ? "currentColor" : "none"}
                  />
                </button>
              </div>
            ))}

            <button
              onClick={() => setShowMore(!showMore)}
              className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {showMore && (
            <div className="mt-4 space-y-2">
              {sitesData.more.map((site) => (
                <div key={site.name} className="flex items-center justify-between">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm hover:underline"
                    style={{ color: site.color }}
                  >
                    {site.name}
                  </a>
                  <button
                    onClick={() => makeMain(site)}
                    className="ml-2 p-1 bg-gray-100 rounded-full hover:bg-gray-200"
                    title="Make Main"
                  >
                    <Star
                      size={14}
                      className="text-yellow-500"
                      fill={isMain(site) ? "currentColor" : "none"}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
