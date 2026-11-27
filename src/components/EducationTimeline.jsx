import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data/data';

const EducationTimeline = () => {
    return (
        <section
            id="education"
            className="py-20 bg-[#F7F3ED] dark:bg-[#0C0907] border-t border-[#D8CEC2] dark:border-[#3A2A20] transition-colors duration-300"
        >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.3 }}
                    className="max-w-2xl mb-12"
                >
                    <p className="section-subtitle mb-1">Academic Background</p>
                    <h2 className="section-title">Education</h2>
                </motion.div>

                {/* Vertical Timeline */}
                <div className="relative pl-6 sm:pl-8 border-l-2 border-[#D8CEC2] dark:border-[#3A2A20] space-y-10 ml-2 sm:ml-4">
                    {educationData.map((item, index) => (
                        <motion.div
                            key={item.id + index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.35, delay: index * 0.1 }}
                            className="relative group"
                        >
                            
                            {/* Timeline Node */}
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.25, delay: index * 0.1 + 0.1 }}
                                className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#6E473B] dark:bg-[#FF7A45] dark:shadow-[0_0_12px_2px_rgba(255,122,69,0.6)] ring-4 ring-[#F7F3ED] dark:ring-[#0C0907]"
                            />

                            {/* Timeline Card */}
                            <div className="card-clean bg-[#F7F3ED] dark:bg-[#1A130F] p-6 space-y-3 border border-[#D8CEC2] dark:border-[#3A2A20]">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                                    <div>
                                        <h3 className="text-xl font-bold text-[#291C0E] dark:text-[#F7EDE2]">
                                            {item.degree}
                                        </h3>
                                        <p className="text-base font-semibold text-[#4A3A2E] dark:text-[#C8BBB0] mt-0.5">
                                            {item.institution}
                                        </p>
                                        <p className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0]">
                                            {item.branch}
                                        </p>
                                    </div>

                                    <div className="text-xs font-semibold px-3 py-1 rounded bg-[#EDE6DA] dark:bg-[#120D0A] text-[#4A3A2E] dark:text-[#C8BBB0] border border-[#D8CEC2] dark:border-[#3A2A20] self-start">
                                        {item.duration}
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#6B5A4E] dark:text-[#9C8B7F] pt-1 border-t border-[#D8CEC2] dark:border-[#3A2A20]">
                                    <span className="font-bold text-[#291C0E] dark:text-[#F7EDE2]">{item.score}</span>
                                    <span>•</span>
                                    <span>{item.location}</span>
                                </div>

                                <p className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                                    {item.description}
                                </p>

                                {item.highlights && item.highlights.length > 0 && (
                                    <ul className="space-y-1.5 pt-2">
                                        {item.highlights.map((point, pIdx) => (
                                            <li key={pIdx} className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] flex items-start gap-2">
                                                <span className="text-[#6E473B] dark:text-[#F59E6B] font-bold">•</span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default EducationTimeline;
