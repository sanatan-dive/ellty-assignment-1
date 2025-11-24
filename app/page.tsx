"use client";

import { useState } from "react";

export default function Home() {
  const [checkedPages, setCheckedPages] = useState<Set<number>>(new Set([2]));

  const pages = [
    { id: 1, label: "Page 1" },
    { id: 2, label: "Page 2" },
    { id: 3, label: "Page 3" },
    { id: 4, label: "Page 4" },
  ];

  const allPagesChecked = checkedPages.size === pages.length;
  const somePagesChecked =
    checkedPages.size > 0 && checkedPages.size < pages.length;

  const handleAllPagesToggle = () => {
    if (allPagesChecked) {
      setCheckedPages(new Set());
    } else {
      setCheckedPages(new Set(pages.map((p) => p.id)));
    }
  };

  const handlePageToggle = (pageId: number) => {
    const newChecked = new Set(checkedPages);
    if (newChecked.has(pageId)) {
      newChecked.delete(pageId);
    } else {
      newChecked.add(pageId);
    }
    setCheckedPages(newChecked);
  };

  const handleDone = () => {
    const selectedPages = pages
      .filter((p) => checkedPages.has(p.id))
      .map((p) => p.label);
    alert(`Selected pages: ${selectedPages.join(", ") || "None"}`);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 shadow-2xl">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        {/* All pages option */}
        <div className="flex items-center justify-between border-b border-[#CDCDCD] pb-4">
          <span className="text-base text-[#1F2128]">All pages</span>
          <button
            onClick={handleAllPagesToggle}
            className="group relative h-6 w-6 flex-shrink-0 rounded transition-all"
            aria-label="Toggle all pages"
          >
            <div
              className={`h-6 w-6 rounded transition-all ${
                allPagesChecked
                  ? "bg-[#2469F6] group-hover:bg-[#5087F8]"
                  : somePagesChecked
                  ? "bg-[#2469F6] group-hover:bg-[#5087F8]"
                  : "border-2 border-gray-300 bg-white group-hover:border-transparent group-hover:bg-[#5087F8]"
              }`}
            >
              {allPagesChecked && (
                <div className="flex h-full items-center justify-center">
                  <svg
                    className="h-4 w-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
              {somePagesChecked && !allPagesChecked && (
                <div className="flex h-full items-center justify-center">
                  <div className="h-0.5 w-3 bg-white" />
                </div>
              )}
              {!allPagesChecked && !somePagesChecked && (
                <div className="flex h-full items-center justify-center">
                  <svg
                    className="h-4 w-4 text-white opacity-0 transition-opacity group-hover:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </div>
          </button>
        </div>

        {/* Individual page options */}
        <div className="space-y-0 border-b border-[#CDCDCD] pb-4 pt-4">
          {pages.map((page) => (
            <div
              key={page.id}
              className="flex items-center justify-between  py-4"
            >
              <span className="text-base text-[#1F2128]">{page.label}</span>
              <button
                onClick={() => handlePageToggle(page.id)}
                className="group relative h-6 w-6 flex-shrink-0 rounded transition-all"
                aria-label={`Toggle ${page.label}`}
              >
                <div
                  className={`h-6 w-6 rounded transition-all ${
                    checkedPages.has(page.id)
                      ? "bg-[#2469F6] group-hover:bg-[#5087F8]"
                      : "border-2 border-gray-300 bg-white group-hover:border-transparent group-hover:bg-[#5087F8]"
                  }`}
                >
                  {checkedPages.has(page.id) && (
                    <div className="flex h-full items-center justify-center">
                      <svg
                        className="h-4 w-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  )}
                  {!checkedPages.has(page.id) && (
                    <div className="flex h-full items-center justify-center">
                      <svg
                        className="h-4 w-4 text-white opacity-0 transition-opacity group-hover:opacity-100"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Done button */}
        <button
          onClick={handleDone}
          className="mt-6 w-full  rounded-lg bg-[#FFCE22] py-3.5 text-base font-medium text-[#1F2128] transition-all hover:bg-[#FFD84D] "
        >
          Done
        </button>
      </div>
    </div>
  );
}
