import React from 'react';
import BrandIcon from './BrandIcon';
import { projectsData } from '../data/data';
import ProjectCard from './ProjectCard';

const Projects = () => {
    const featuredProject = projectsData.find(p => p.isFeatured) || projectsData[0];
    const otherProjects = projectsData.filter(p => p.id !== featuredProject.id);

    return (
        <section
            id="projects"
            className="py-20 bg-[#F7F3ED] dark:bg-[#0C0907] border-t border-[#D8CEC2] dark:border-[#3A2A20] transition-colors duration-300"
        >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div data-reveal className="max-w-2xl mb-12">
                    <p className="section-subtitle mb-1">Showcase</p>
                    <h2 className="section-title">Projects</h2>
                </div>

                {/* Featured Project Spotlight */}
                {featuredProject && (
                    <div data-reveal className="mb-12">
                        <div className="card-clean bg-[#F7F3ED] dark:bg-[#1A130F] p-6 sm:p-8 space-y-6 border border-[#D8CEC2] dark:border-[#3A2A20]">

                            {featuredProject.image && (
                                <div className="-mx-6 -mt-6 sm:-mx-8 sm:-mt-8 aspect-[21/9] overflow-hidden rounded-t-lg border-b border-[#D8CEC2] dark:border-[#3A2A20] bg-[#EDE6DA] dark:bg-[#120D0A]">
                                    <img
                                        src={featuredProject.image}
                                        alt={`${featuredProject.title} screenshot`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>
                            )}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8CEC2] dark:border-[#3A2A20] pb-4">
                                <div>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-[#6E473B] dark:text-[#F59E6B]">
                                        Featured Project
                                    </span>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#291C0E] dark:text-[#F7EDE2] mt-0.5">
                                        {featuredProject.title}
                                    </h3>
                                </div>

                                <div className="flex items-center gap-3">
                                    {(featuredProject.githubUrl || featuredProject.github) && (
                                        <a
                                            href={featuredProject.githubUrl || featuredProject.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-secondary"
                                        >
                                            GitHub
                                        </a>
                                    )}
                                    {(featuredProject.liveDemoUrl || featuredProject.liveDemo) && (
                                        <a
                                            href={featuredProject.liveDemoUrl || featuredProject.liveDemo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-primary"
                                        >
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>

                            <p className="text-base text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                                {featuredProject.shortDescription || featuredProject.description}
                            </p>

                            {/* Features Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                                {featuredProject.problemSolved && (
                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#291C0E] dark:text-[#F7EDE2]">
                                            Problem Solved
                                        </p>
                                        <p className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                                            {featuredProject.problemSolved}
                                        </p>
                                    </div>
                                )}

                                {((featuredProject.keyFeatures && featuredProject.keyFeatures.length > 0) || (featuredProject.achievements && featuredProject.achievements.length > 0)) && (
                                    <div className={`space-y-2 ${featuredProject.problemSolved ? '' : 'md:col-span-2'}`}>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-[#291C0E] dark:text-[#F7EDE2]">
                                            {featuredProject.keyFeatures ? "Key Features" : "Key Achievements"}
                                        </p>
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                                            {(featuredProject.keyFeatures || featuredProject.achievements || []).map((feat, fIdx) => (
                                                <li key={fIdx} className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] flex items-start gap-2">
                                                    <span className="text-[#6E473B] dark:text-[#F59E6B] font-bold">•</span>
                                                    <span>{feat}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            {/* Tech Stack */}
                            <div className="pt-4 border-t border-[#D8CEC2] dark:border-[#3A2A20]">
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B5A4E] dark:text-[#9C8B7F] mb-3">
                                    Technologies Used
                                </p>
                                <div className="flex flex-wrap items-center gap-3">
                                    {featuredProject.technologies.map((tech) => {
                                        const Icon = tech.icon;
                                        return (
                                            <div
                                                key={tech.name}
                                                className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#EDE6DA] dark:bg-[#120D0A] border border-[#D8CEC2] dark:border-[#3A2A20]"
                                            >
                                                <BrandIcon icon={Icon} color={tech.brandColor} className="w-4 h-4" />
                                                <span className="text-xs font-medium text-[#4A3A2E] dark:text-[#C8BBB0]">
                                                    {tech.name}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                        </div>
                    </div>
                )}

                {/* Additional Projects Grid */}
                <div data-reveal-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {otherProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Projects;
