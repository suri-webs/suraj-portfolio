import Image from "next/image";
import { AuroraText } from "../ui/aurora-text";
import { Badge } from "../ui/badge";
import { TextAnimate } from "../ui/text-animate";


const Skills = [
    "Responsive Websites",
    "Web Applications",
    "E-commerce Sites",
    "Admin Dashboards",
    "Landing Pages",
    "API Integration",
    "Payment Systems",
    "Real-time Features"
]

export default function Course() {
    return (
        <section className="w-full h-[400px] max-md:h-full relative max-md:my-5 flex justify-center items-center">
            {/* <Image src={"/images/3d-hand.png"} className="absolute rotate-15 -left-15" alt="" width={150} height={400} /> */}
            <div className="w-[85%]  max-md:w-[95%] max-md:gap-10 h-full flex flex-wrap  justify-center items-center">
                <div className="w-[50%] max-md:w-full flex flex-wrap  h-full max-md:p-2 p-10">
                    <div className="flex flex-col gap-5">
                        <TextAnimate className="text-4xl font-bold" animation="slideUp" by="word">
                            Experience
                        </TextAnimate>
                        <TextAnimate animation="slideUp" by="word">
                            I've been coding solutions and building my web development skills for the past 1 years here's a glimpse into my journey.
                        </TextAnimate>
                        <TextAnimate className="text-6xl hover:text-white duration-200 text-[#ffffffa9] font-bold" animation="slideUp" by="word">
                            SKILLSYARD EDUTECH PVT. LTD.
                        </TextAnimate>


                    </div>

                </div>
                <div className="w-[50%]  max-md:w-full flex flex-col flex-wrap  max-md:p-2  gap-5 h-full max-md:h-fit font-semibold py-10 pl-10">
                    <TextAnimate animation="slideUp" className="text-end" by="word">
                        Developing responsive web applications using React, JavaScript, and modern frameworks through comprehensive training and internship at SkillsYard Edutech, building scalable solutions for real-world digital challenges.
                    </TextAnimate>
                    <div className="text-end text-4xl flex justify-end">
                        <TextAnimate>
                            April 2024 -
                        </TextAnimate>
                        <AuroraText>PRESENT</AuroraText>
                    </div>
                    <div className="flex flex-wrap mt-2 items-end justify-end gap-3">
                        {Skills.map((item, index) => (
                            <Badge key={index} variant="secondary" className="px-3 py-1 text-sm">
                                {item}
                            </Badge>
                        ))}
                    </div>
                </div>
            </div>

        </section >
    )
}