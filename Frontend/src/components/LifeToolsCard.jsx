import React, { useState, useEffect } from "react";
import { ChevronRight, Star } from "lucide-react";

export default function LifeToolsCard({ data }) {
  const [hover, setHover] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const [mainItem, setMainItem] = useState(() => {
    try {
      const saved = localStorage.getItem(data.storageKey || "mainItem");
      return saved ? JSON.parse(saved) : data.main;
    } catch {
      return data.main;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(data.storageKey || "mainItem", JSON.stringify(mainItem));
    } catch {}
  }, [mainItem, data.storageKey]);

  const makeMain = (item) => setMainItem(item);
  const isMain = (item) => mainItem.name === item.name;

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
      <a href={mainItem.url} target="_blank" rel="noopener noreferrer">
        {mainItem.logo && (
          <img
            src={mainItem.logo}
            alt={mainItem.name}
            className="w-16 h-16 mx-auto mb-3 drop-shadow-sm"
          />
        )}
        <h2 className="text-xl font-semibold text-gray-800">{mainItem.name}</h2>
        {mainItem.tagline && (
          <p className="text-sm text-gray-500 mt-1 italic">{mainItem.tagline}</p>
        )}
      </a>

      {/* Hover Content */}
      {hover && (
        <div className="mt-5 transition-all duration-300">
          {data.related?.length > 0 && (
            <>
              <h3 className="text-sm font-medium text-gray-600 mb-2">Also explore</h3>
              <div className="flex justify-center gap-3 flex-wrap">
                {data.related.map((item) => (
                  <div key={item.name} className="relative group">
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={item.name}
                          className="w-10 h-10 rounded-full border bg-white p-1 hover:scale-110 transition"
                        />
                      ) : (
                        <div
                          className="w-10 h-10 flex items-center justify-center rounded-full border bg-white hover:scale-110 transition"
                          style={{ backgroundColor: item.color || "#eee" }}
                        >
                          {item.name[0]}
                        </div>
                      )}
                    </a>
                    <button
                      onClick={() => makeMain(item)}
                      className="absolute -top-2 -right-2 bg-white shadow rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                      title="Make Main"
                    >
                      <Star
                        size={14}
                        className="text-yellow-500"
                        fill={isMain(item) ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                ))}
                {data.more?.length > 0 && (
                  <button
                    onClick={() => setShowMore(!showMore)}
                    className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"
                  >
                    <ChevronRight size={18} />
                  </button>
                )}
              </div>
            </>
          )}

          {showMore && data.more?.length > 0 && (
            <div className="mt-4 space-y-2">
              {data.more.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm hover:underline"
                    style={{ color: item.color || "black" }}
                  >
                    {item.name}
                  </a>
                  <button
                    onClick={() => makeMain(item)}
                    className="ml-2 p-1 bg-gray-100 rounded-full hover:bg-gray-200"
                    title="Make Main"
                  >
                    <Star
                      size={14}
                      className="text-yellow-500"
                      fill={isMain(item) ? "currentColor" : "none"}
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
