import Image from "next/image";
import { BorderBeam } from "../ui/border-beam";
import { TypingAnimation } from "../ui/typing-animation";
import { TextAnimate } from "../ui/text-animate";
import { RainbowButton } from "../ui/rainbow-button";
import Link from "next/link";
import { projectsData } from "@/lib/utils";

export default function Projects() {
    return (
        <section className="w-full flex justify-center items-center">
            <div className="w-[85%] h-full flex flex-col gap-10 py-10 pl-10">
                <h1 className="text-4xl md:text-6xl font-bold">
                    <span className="gradient-text">
                        <TypingAnimation>My Projects</TypingAnimation>
                    </span>
                </h1>

                <div className="w-full h-full grid grid-cols-3 gap-10">
                    {projectsData.map((project) => (
                        <div
                            key={project.id}
                            className={`border rounded-2xl h-[400px] relative overflow-hidden ${project.borderColor} bg-linear-to-br ${project.gradient}`}
                        >
                            <div className="w-full h-[200px] mt-2 flex items-center justify-center bg-transparent">
                                <div className={`rounded-xl overflow-hidden group shadow-xl duration-500 ${project.hoverShadow} w-[90%] relative h-[90%]`}>
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-fill group-hover:hidden object-center z-10"
                                        style={{ objectPosition: 'center' }}
                                    />
                                    <div className="w-full h-full bg-black absolute top-0 left-0 z-0 hidden group-hover:block">
                                        <video
                                            src={project.video}
                                            className="w-full h-full object-fill"
                                            autoPlay
                                            loop
                                            muted
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 flex flex-col gap-2">
                                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                                <TextAnimate animation="slideUp" className="text-sm text-gray-300" by="word">
                                    {project.description}
                                </TextAnimate>
                                <RainbowButton variant="outline" className="w-fit mt-2 rounded-xl">
                                    <Link href={project.link}>
                                        Check Now
                                    </Link>
                                </RainbowButton>
                            </div>

                            {/* First BorderBeam */}
                            <BorderBeam
                                duration={11}
                                size={280}
                                borderWidth={2.5}
                                colorFrom={project.beamFrom}
                                colorTo={project.beamTo}
                                delay={0}
                            />

                            {/* Second BorderBeam */}
                            <BorderBeam
                                duration={11}
                                size={280}
                                borderWidth={2.5}
                                colorFrom={project.beamFrom2}
                                colorTo={project.beamTo2}
                                delay={5.5}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
