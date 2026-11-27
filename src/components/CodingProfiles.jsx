import React from 'react';
import BrandIcon from './BrandIcon';
import { personalInfo } from '../data/data';

const CodingProfiles = () => {
    const profiles = Object.values(personalInfo.profiles);

    return (
        <section
            id="coding-profiles"
            className="py-20 bg-[#EDE6DA] dark:bg-[#120D0A] border-t border-[#D8CEC2] dark:border-[#3A2A20] transition-colors duration-300"
        >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div data-reveal className="max-w-2xl mb-12">
                    <p className="section-subtitle mb-1">Profiles</p>
                    <h2 className="section-title">Coding & Professional Profiles</h2>
                </div>

                {/* Profiles Grid */}
                <div data-reveal-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {profiles.map((profile) => {
                        const Icon = profile.icon;
                        return (
                            <a
                                key={profile.name}
                                href={profile.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="card-clean card-link p-6 flex flex-col justify-between space-y-4 group"
                                aria-label={`Visit ${profile.name} profile`}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="p-2.5 rounded-lg bg-[#EDE6DA] dark:bg-[#120D0A] border border-[#D8CEC2] dark:border-[#3A2A20]">
                                            <BrandIcon icon={Icon} color={profile.brandColor} className="w-6 h-6" />
                                        </div>
                                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#EDE6DA] dark:bg-[#120D0A] text-[#4A3A2E] dark:text-[#C8BBB0] border border-[#D8CEC2] dark:border-[#3A2A20]">
                                            {profile.badge}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-[#291C0E] dark:text-[#F7EDE2]">
                                            {profile.name}
                                        </h3>
                                        <p className="text-xs text-[#4A3A2E] dark:text-[#C8BBB0] font-mono">
                                            {profile.username}
                                        </p>
                                    </div>

                                    <p className="text-sm text-[#4A3A2E] dark:text-[#C8BBB0] leading-relaxed">
                                        {profile.description}
                                    </p>
                                </div>

                                <div className="pt-3 border-t border-[#D8CEC2] dark:border-[#3A2A20] flex items-center justify-between text-xs font-bold text-[#291C0E] dark:text-[#F59E6B] group-hover:text-[#6E473B] dark:group-hover:text-[#FFB86B]">
                                    <span>Visit Profile</span>
                                    <span>→</span>
                                </div>
                            </a>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default CodingProfiles;
