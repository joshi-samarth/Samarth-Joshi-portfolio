import React from 'react';
import BrandIcon from './BrandIcon';
import { skillsData } from '../data/data';

const Skills = () => {
    return (
        <section
            id="skills"
            className="py-20 bg-[#EDE6DA] dark:bg-[#120D0A] border-t border-[#D8CEC2] dark:border-[#3A2A20] transition-colors duration-300"
        >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div data-reveal className="max-w-2xl mb-12">
                    <p className="section-subtitle mb-1">Tech Stack</p>
                    <h2 className="section-title">Skills</h2>
                </div>

                {/* Categorized Grids */}
                <div data-reveal-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.entries(skillsData).map(([key, category]) => (
                        <div
                            key={key}
                            className="card-clean bg-[#F7F3ED] dark:bg-[#1A130F] p-6 flex flex-col justify-between space-y-4 border border-[#D8CEC2] dark:border-[#3A2A20]"
                        >
                            <div>
                                <h3 className="text-lg font-bold text-[#291C0E] dark:text-[#F7EDE2] mb-1 flex items-center gap-2">
                                    <span className="w-1.5 h-4 bg-[#6E473B] dark:bg-[#FF7A45] rounded-full"></span>
                                    <span>{category.title}</span>
                                </h3>
                                <p className="text-xs text-[#4A3A2E] dark:text-[#C8BBB0] mb-4">
                                    {category.description}
                                </p>

                                <div className="grid grid-cols-2 gap-2.5">
                                    {category.items.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <div
                                                key={item.name}
                                                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#EDE6DA] dark:bg-[#120D0A] border border-[#D8CEC2] dark:border-[#3A2A20]"
                                            >
                                                <BrandIcon icon={Icon} color={item.brandColor} className="w-5 h-5 flex-shrink-0" />
                                                <span className="text-xs font-medium text-[#291C0E] dark:text-[#F7EDE2] truncate">
                                                    {item.name}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Skills;
