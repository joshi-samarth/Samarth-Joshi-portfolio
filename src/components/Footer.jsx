import React from 'react';
import { personalInfo } from '../data/data';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const profiles = Object.values(personalInfo.profiles);

    return (
        <footer className="bg-[#291C0E] dark:bg-[#080605] border-t border-[#4F3028] dark:border-[#3A2A20] py-12 text-[#F7F3ED] dark:text-[#F7EDE2] transition-colors duration-300">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                
                <h3 className="text-lg font-bold text-[#F7F3ED] dark:text-[#F7EDE2]">
                    {personalInfo.name}
                </h3>

                <p className="text-xs text-[#D8CEC2] dark:text-[#9C8B7F] font-medium">
                    Software Developer • Full Stack Developer • Problem Solver
                </p>

                <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#D8CEC2] dark:text-[#C8BBB0] pt-2">
                    {profiles.map((profile) => (
                        <a
                            key={profile.name}
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#F7F3ED] dark:text-[#C8BBB0] hover:text-[#C0836B] dark:hover:text-[#F59E6B] underline-offset-4 hover:underline transition-colors font-medium"
                        >
                            {profile.name}
                        </a>
                    ))}
                </div>

                <div className="pt-6 border-t border-[#4F3028] dark:border-[#3A2A20] text-xs text-[#D8CEC2] dark:text-[#9C8B7F]">
                    © {currentYear} {personalInfo.name}. All rights reserved.
                </div>

            </div>
        </footer>
    );
};

export default Footer;
