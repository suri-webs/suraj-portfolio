"use client";

import { Badge } from "@/components/ui/badge";
import { IconCloud } from "../ui/icon-cloud";
import { SparklesText } from "../ui/sparkles-text";

const slugs = [
    "typescript",
    "javascript",
    "tailwindcss",
    "magicui",
    "shadcn",
    "react",
    "html5",
    "css3",
    "express",
    "vercel",
    "git",
    "github",
    "visualstudiocode",
    "nodedotjs",
    "openai",
    "perplexity",
    "tanstack",
    "hostinger",
    "postman",
    "canva",
    "axios",
];

const skills = [
    "HTML5",
    "CSS3",
    "TailwindCSS",
    "TypeScript / JavaScript",
    "Node.js",
    "React.js",
    "Express.js",
    "Next.js",
    "Git",
    "Postman",
    "GitHub",
    "Vercel",
];

export default function Skills() {
    const images = slugs.map(
        (slug) => `https://cdn.simpleicons.org/${slug}/gray`
    );

    return (
        <section className="w-full flex flex-col md:flex-row items-center justify-center">
            <div className="w-[85%]   h-fit  flex flex-col-reverse md:flex-row items-center justify-between   ">
                <IconCloud images={images} />

                <div className="w-full md:w-[40%]  flex justify-end  items-end flex-col gap-10">
                    <SparklesText>Skills</SparklesText>

                    <div className="flex flex-wrap items-end justify-end gap-3">
                        {skills.map((item, index) => (
                            <Badge key={index} variant="secondary" className="px-3 py-1 text-sm">
                                {item}
                            </Badge>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
