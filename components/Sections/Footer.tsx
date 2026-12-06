'use client';

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import {
FiMail,
FiPhone,
FiDownload,
FiFileText,
FiFacebook,
FiGithub,
FiLinkedin,
FiInstagram,
FiArrowRight
} from "react-icons/fi";
import { FaDatabase, FaServer, FaWandMagicSparkles } from "react-icons/fa6";

import {
SiNextdotjs,
SiTypescript,
SiTailwindcss,
SiVercel,
SiShadcnui,
SiPython,
SiFastapi,
SiPostgresql,
SiRender,
SiRadixui,
SiEslint,
SiPydantic,
SiNeon,
SiGit,
SiGithub,
SiPnpm
} from "react-icons/si";
import { getAllContent, getResumeDownloadUrl, getResumeViewUrl } from "@/app/lib/api";

const ClaudeLogo = () => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.29 5.29l2.83 2.83M15.88 15.88l2.83 2.83M18.71 5.29l-2.83 2.83M8.12 15.88l-2.83 2.83" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
);

const ChatGPTLogo = () => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3.1 16.1 5.5 16.1 10.1 12 12.5 7.9 10.1 7.9 5.5 12 3.1Z" />
            <path d="M16.1 5.5 19.4 7.4 19.4 12 15.4 14.3 12 12.5" />
            <path d="M19.4 12 19.4 15.8 15.4 18.1 11.4 15.8 11.4 12.9" />
            <path d="M15.4 18.1 12 20.1 7.9 17.7 7.9 13.1 11.4 11.1" />
            <path d="M7.9 17.7 4.6 15.8 4.6 11.2 8.6 8.9 12 10.8" />
            <path d="M4.6 11.2 4.6 7.4 8.6 5.1 12.6 7.4 12.6 11.1" />
        </g>
    </svg>
);

const Footer = () => {
const [contactEmail, setContactEmail] = useState("");
const [contactPhone, setContactPhone] = useState("");

useEffect(() => {
    getAllContent().then((blocks) => {
        const contacts = blocks.find((block) => block.key === "CONTACT_INFO");
        if (contacts?.paragraphs[0]) setContactEmail(contacts.paragraphs[0]);
        if (contacts?.paragraphs[1]) setContactPhone(contacts.paragraphs[1]);
    }).catch(() => {});
}, []);

const resumeViewUrl = getResumeViewUrl();
const resumeDownloadUrl = getResumeDownloadUrl();

const contactInfo = [
    ...(contactEmail.trim()
        ? [{ icon: <FiMail />, text: contactEmail, href: `mailto:${contactEmail}` }]
        : []),
    ...(contactPhone.trim()
        ? [{ icon: <FiPhone />, text: contactPhone, href: `tel:${contactPhone.replace(/[^+\d]/g, "")}` }]
        : [])
];

const cvLinks = [
    {
        icon: <FiFileText />,
        text: "View CV",
        href: resumeViewUrl,
        variant: "outline"
    },
    {
        icon: <FiDownload />,
        text: "Download CV",
        href: resumeDownloadUrl,
        variant: "primary"
    }
];

const socialMedia = [
    {
        icon: <FiFacebook />,
        href: "https://www.facebook.com/jorielbrian.sudario?mibextid=ZbWKwL",
        label: "Facebook"
    },
    {
        icon: <FiGithub />,
        href: "https://github.com/JorielBrian",
        label: "GitHub"
    },
    {
        icon: <FiLinkedin />,
        href: "https://www.linkedin.com/in/joriel-brian-sudario-b14728265",
        label: "LinkedIn"
    },
    {
        icon: <FiInstagram />,
        href: "https://instagram.com/jorielbrian?igshid=MzNlNGNkZWQ4Mg==",
        label: "Instagram"
    }
];

const techStack = [
    { icon: <SiNextdotjs />, label: "Next.js" },
    { icon: <SiTypescript />, label: "TypeScript" },
    { icon: <SiPython />, label: "Python" },
    { icon: <SiFastapi />, label: "FastAPI" },
    { icon: <FaServer />, label: "Uvicorn" },
    { icon: <SiPostgresql />, label: "PostgreSQL" },
    { icon: <FaDatabase />, label: "SQLAlchemy" },
    { icon: <SiPydantic />, label: "Pydantic" },
    { icon: <ClaudeLogo />, label: "Claude" },
    { icon: <ChatGPTLogo />, label: "ChatGPT" },
    { icon: <SiTailwindcss />, label: "Tailwind CSS" },
    { icon: <SiShadcnui />, label: "shadcn/ui" },
    { icon: <SiRadixui />, label: "Radix UI" },
    { icon: <FaWandMagicSparkles />, label: "Motion" },
    { icon: <SiNeon />, label: "Neon" },
    { icon: <SiVercel />, label: "Vercel" },
    { icon: <SiRender />, label: "Render" },
    { icon: <SiEslint />, label: "ESLint" },
    { icon: <SiGit />, label: "Git" },
    { icon: <SiGithub />, label: "GitHub" },
    { icon: <SiPnpm />, label: "pnpm" }
];

return (
    <motion.footer
        id="connect"
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ ease: "easeIn", duration: 0.25 }}
        className="w-full py-20 bg-blue-950/50 border-t-2 border-blue-800/80"
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
{contactInfo.length > 0 && (
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-center lg:text-left p-6 rounded-xl bg-linear-to-b from-blue-950/30 to-blue-950 border-2 border-blue-700/80 hover:border-blue-600 transition-colors"
                >
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 justify-center lg:justify-start">
                        <FiMail className="text-blue-200" /> Contact
                    </h2>

                    <div className="space-y-3">
                        {contactInfo.map((item, index) => (
                            <motion.a
                                key={index}
                                href={item.href}
                                whileHover={{ x: 4 }}
                                className="flex items-center gap-3 text-gray-300 hover:text-blue-200 transition-colors duration-300 group"
                            >
                                <span className="text-blue-400 group-hover:text-blue-200 text-lg">{item.icon}</span>
                                <span className="text-sm sm:text-base">{item.text}</span>
                            </motion.a>
                        ))}
                    </div>
                </motion.section>
            )}

                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-center p-6 rounded-xl bg-linear-to-b from-blue-900/40 to-blue-950/60 border-2 border-blue-700/80 hover:border-blue-600 transition-colors"
                >
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 justify-center">
                        <FiFileText className="text-blue-200" /> CV
                    </h2>

                    <div className="flex flex-col gap-3">
                        {cvLinks.map((link, index) => (
                            <motion.a
                                key={index}
                                href={link.href}
                                target={link.variant === "outline" ? "_blank" : undefined}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
                                    link.variant === "primary"
                                        ? "bg-linear-to-b from-blue-600 to-blue-700 text-white hover:from-blue-500 hover:to-blue-600 shadow-lg hover:shadow-blue-500/50"
                                        : "border-2 border-blue-600/80 text-blue-200 hover:bg-blue-600/20"
                                }`}
                            >
                                {link.icon}
                                {link.text}
                            </motion.a>
                        ))}
                    </div>
                </motion.section>

                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-center lg:text-left p-6 rounded-xl bg-linear-to-b from-blue-950/30 to-blue-950 border-2 border-blue-700/80 hover:border-blue-600 transition-colors"
                >
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 justify-center lg:justify-start">
                        <FiLinkedin className="text-blue-200" /> Connect
                    </h2>

                    <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                        {socialMedia.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.href}
                                aria-label={social.label}
                                whileHover={{ scale: 1.1, y: -4 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-3 bg-linear-to-b from-blue-900 to-blue-950 border-2 border-blue-700/80 rounded-full hover:border-blue-600/80 hover:bg-blue-800 transition-all duration-300 text-blue-200 hover:text-white"
                            >
                                <span className="text-xl">{social.icon}</span>
                            </motion.a>
                        ))}
                    </div>
                </motion.section>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="border-t-2 border-blue-700/80 pt-12"
            >
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    Built with <FiArrowRight className="text-blue-400" />
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {techStack.map((tech, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -4 }}
                            className="flex items-center gap-2 px-3 py-3 bg-linear-to-b from-blue-900/40 to-blue-950/60 border border-blue-700/80 hover:border-blue-600 rounded-lg transition-colors hover:bg-blue-900/50 cursor-pointer"
                        >
                            <span className="text-blue-400 text-lg">{tech.icon}</span>
                            <span className="text-xs sm:text-sm font-medium text-gray-200">{tech.label}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="border-t-2 border-blue-700/80 mt-12 pt-8 text-center"
            >
                <p className="text-gray-400 text-sm mb-1">
                    © {new Date().getFullYear()} Joriel Brian Sudario. All rights reserved.
                </p>
                <p className="text-gray-500 text-xs">
                    Built with Next.js, TypeScript, Python, FastAPI, PostgreSQL, and more.
                </p>
            </motion.div>
        </div>
    </motion.footer>
);
};

export default Footer;
