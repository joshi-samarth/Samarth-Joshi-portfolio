import React from 'react';
import BrandIcon from './BrandIcon';

const ProjectCard = ({ project }) => {
    return (
        <div className="card-clean tilt bg-[#F7F3ED] dark:bg-[#1A130F] border border-[#D8CEC2] dark:border-[#3A2A20] flex flex-col justify-between h-full overflow-hidden">
            <div>
                {/* Screenshot (add `image: "/images/your-project.webp"` in data.js) */}
                {project.image && (
                    <div className="aspect-video w-full bg-[#EDE6DA] dark:bg-[#120D0A] border-b border-[#D8CEC2] dark:border-[#3A2A20] overflow-hidden">
                        <img
                            src={project.image}
                            alt={`${project.title} screenshot`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top"
                        />
                    </div>
                )}

                {/* Project Header Area */}
                <div className="px-6 pt-5 pb-4 bg-[#EDE6DA] dark:bg-[#120D0A] border-b border-[#D8CEC2] dark:border-[#3A2A20] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#F7F3ED] dark:bg-[#1A130F] border border-[#D8CEC2] dark:border-[#3A2A20] text-[#4A3A2E] dark:text-[#C8BBB0]">
                            {project.category || project.duration || "Project"}
                        </span>
                        {project.isFeatured && (
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#291C0E] dark:text-[#F59E6B]">
                                Featured
                            </span>
                        )}
                    </div>
                    <h3 className="text-lg font-bold text-[#291C0E] dark:text-[#F7EDE2] leading-snug">
                        {project.title}
                    </h3>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-4">
                    <p className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                        {project.shortDescription || project.description}
                    </p>

                    {project.problemSolved && (
                        <div className="p-3.5 rounded-lg bg-[#EDE6DA] dark:bg-[#120D0A] border border-[#D8CEC2] dark:border-[#3A2A20] space-y-1">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#291C0E] dark:text-[#F7EDE2] block">
                                Problem Solved
                            </span>
                            <p className="text-xs text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                                {project.problemSolved}
                            </p>
                        </div>
                    )}

                    {((project.keyFeatures && project.keyFeatures.length > 0) || (project.achievements && project.achievements.length > 0)) && (
                        <div className="space-y-1.5">
                            <span className="text-xs font-semibold text-[#291C0E] dark:text-[#F7EDE2] block">
                                {project.keyFeatures ? "Key Features" : "Key Highlights"}
                            </span>
                            <ul className="space-y-1">
                                {(project.keyFeatures || project.achievements || []).slice(0, 4).map((feat, fIdx) => (
                                    <li key={fIdx} className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] flex items-start gap-2">
                                        <span className="text-[#6E473B] dark:text-[#F59E6B] font-bold">•</span>
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer Area: Technologies & Links */}
            <div className="px-6 pb-6 pt-3 border-t border-[#D8CEC2] dark:border-[#3A2A20] space-y-4">
                {/* Tech Icons */}
                {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                        {project.technologies.map((tech) => {
                            const Icon = tech.icon;
                            return (
                                <div
                                    key={tech.name}
                                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#EDE6DA] dark:bg-[#120D0A] border border-[#D8CEC2] dark:border-[#3A2A20]"
                                    title={tech.name}
                                >
                                    <BrandIcon icon={Icon} color={tech.brandColor} className="w-4 h-4" />
                                    <span className="text-[11px] font-medium text-[#4A3A2E] dark:text-[#C8BBB0]">
                                        {tech.name}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* CTAs */}
                <div className="flex items-center gap-3 pt-1">
                    {(project.githubUrl || project.github) && (
                        <a
                            href={project.githubUrl || project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary flex-1 text-xs py-2 text-center"
                        >
                            GitHub
                        </a>
                    )}
                    {(project.liveDemoUrl || project.liveDemo) && (
                        <a
                            href={project.liveDemoUrl || project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary flex-1 text-xs py-2 text-center"
                        >
                            Live Demo
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
