import React from 'react';
import { aboutMe } from '../data/data';

const About = () => {
    return (
        <section
            id="about"
            className="py-20 bg-[#EDE6DA] dark:bg-[#120D0A] border-t border-[#D8CEC2] dark:border-[#3A2A20] transition-colors duration-300"
        >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div data-reveal className="max-w-2xl mb-12">
                    <p className="section-subtitle mb-1">Overview</p>
                    <h2 className="section-title">About Me</h2>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Summary */}
                    <div data-reveal className="lg:col-span-5 card-clean bg-[#F7F3ED] dark:bg-[#1A130F] p-6 sm:p-8 space-y-4 border border-[#D8CEC2] dark:border-[#3A2A20]">
                        <h3 className="text-lg font-bold text-[#291C0E] dark:text-[#F7EDE2]">
                            Developer Mindset
                        </h3>
                        <p className="text-base text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                            {aboutMe.summary}
                        </p>
                        <p className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                            I am focused on writing readable, testable code with clean separation of concerns and optimized algorithmic performance.
                        </p>
                    </div>

                    {/* 6 Core Pillars */}
                    <div data-reveal-stagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {aboutMe.pillars.map((pillar) => (
                            <div
                                key={pillar.title}
                                className="card-clean bg-[#F7F3ED] dark:bg-[#1A130F] p-5 space-y-2 border border-[#D8CEC2] dark:border-[#3A2A20]"
                            >
                                <h4 className="text-base font-bold text-[#291C0E] dark:text-[#F7EDE2] flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#6E473B] dark:bg-[#FF7A45] dark:shadow-[0_0_10px_#FF7A45]"></span>
                                    <span>{pillar.title}</span>
                                </h4>
                                <p className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                                    {pillar.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
};

export default About;
