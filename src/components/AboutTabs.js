import React, { useState, useRef, useEffect } from "react";
import img1 from "../assets/img/mission.png"
import img2 from "../assets/img/core-value.png"
import img3 from "../assets/img/quality-statement_.png"

const tabs = [
    {
        img: img1,
        title: "Our Mission",
        content:
            `Serving our customers by adding superior value with our industry expertise, innovative systems and commitment to them. Serving our associates by providing opportunities for associates to grow, advance and secure a prosperous future Serving our suppliers through mutually rewarding relationships Serving the communities in which we live and work

`
    },
    {
        img: img2,
        title: "Our Core Values",
        content: `Uncompromising Integrity: Doing the right thing - every time.

One Team: Great people, great results.

We Deliver: Turning customers into fans.

Better by Design: Doing it right the first time, every time.

Ingenuity: Finding a better way`

    },
    {
        img: img3,
        title: "Our Quality Statement",
        content:
            "Our quality policy states our USPs and showcases that we strive to achieve customer satisfaction through continual improvement, international quality, excellent services and efficiency products.",
    },
    // Add more tabs if needed
];

export default function AboutTabs() {
    const [activeTab, setActiveTab] = useState(0);
    const [pillStyle, setPillStyle] = useState({});
    const tabRefs = useRef([]);

    useEffect(() => {
        const currentTab = tabRefs.current[activeTab];
        if (currentTab) {
            setPillStyle({
                left: currentTab.offsetLeft,
                width: currentTab.offsetWidth,
            });
        }
    }, [activeTab]);

    return (
        <div className="bg-[#14273c]">
            <div className="w-full max-w-7xl mx-auto py-12 px-4 ">
                {/* Center-aligned tab container */}
                <div className="w-full flex justify-center items-center">
                    <div className="relative bg-[#9ed0ed] rounded-full overflow-x-auto scrollbar-hide">
                        <div className="relative w-max flex items-center justify-center space-x-2 px-2 my-1">
                            {/* Sliding pill background */}
                            <span
                                className="absolute top-0 bottom-0 bg-[#174f85] rounded-full transition-all duration-300"
                                style={{
                                    left: pillStyle.left,
                                    width: pillStyle.width,
                                }}
                            ></span>

                            {/* Tab Buttons */}
                            <div role="tablist" aria-label="About Section Tabs" className="tabs">
                                {tabs.map((tab, index) => (
                                    <button
                                        key={index}
                                        role="tab"
                                        id={`tab-${index}`}
                                        aria-selected={activeTab === index}
                                        aria-controls={`tabpanel-${index}`}

                                        ref={(el) => (tabRefs.current[index] = el)}
                                        onClick={() => setActiveTab(index)}
                                        className={`relative z-10 px-5 py-2 font-semibold rounded-full transition-all duration-300 whitespace-nowrap ${activeTab === index
                                            ? "text-white"
                                            : "text-gray-700 hover:text-white"
                                            }`}
                                    >
                                        {tab.title}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="flex flex-col md:flex-row gap-10 justify-center items-center shadow-md rounded-xl   p-6 ">
                    <div className="flex-1">
                        <img src={tabs[activeTab].img} alt={tabs[activeTab].title} loading="lazy" />
                    </div>
                    <div className="flex-1 p-2" role="tabpanel"
                        id={`tabpanel-${activeTab}`}
                        aria-labelledby={`tab-${activeTab}`}>
                        <h2 className="text-4xl font-bold text-[#9ed0ed] mb-4">
                            {tabs[activeTab].title}
                        </h2>
                        {activeTab === 1 ? (
                            <div className="text-white text-lg whitespace-pre-wrap leading-snug">
                                {tabs[activeTab].content}
                            </div>
                        ) : (
                            <p className="text-white text-lg leading-relaxed">
                                {tabs[activeTab].content}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
