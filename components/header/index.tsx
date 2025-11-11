"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Image from "next/image"
import { CoolMode } from "../ui/cool-mode"
import { TypingAnimation } from "../ui/typing-animation"

export default function Header() {
    return (
        <header className="w-full h-fit flex justify-center items-center">
            <div className="w-[85%] max-md:w-[95%] h-fit flex flex-col md:flex-row max-md:gap-10 max-md:justify-start max-md:items-start items-center justify-between z-99">
                <motion.div
                    initial={{ opacity: 1, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-2xl space-y-4"
                >
                    <p className="text-gray-400 text-sm font-mono">
                        const <span className="text-purple-400">Suraj</span> = (name, passion) =&gt;
                    </p>

                    <h1 className="text-5xl md:text-6xl font-bold">
                        <span className="gradient-text">
                            <TypingAnimation>Hi, I'm Suraj</TypingAnimation>
                        </span>
                    </h1>

                    <p className="text-[#FFF] leading-relaxed text-lg">
                        Creative Frontend Developer focused on building dynamic, responsive interfaces with React, dedicated to crafting seamless user experiences through modern web technologies.
                    </p>

                    <div className="flex items-center gap-4 pt-4">
                        <CoolMode>
                            <Button className="bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-full px-6 py-2 text-sm"
                            >
                                ✨ Checkout my Resume
                            </Button>
                        </CoolMode>


                    </div>
                </motion.div>

                <CoolMode options={{ particle: "star" }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex justify-center  border-2 border-purple-500 shadow-lg items-center overflow-hidden w-[270px] rounded-full  h-[270px]"
                    >
                        <Image src="/images/self2.jpg" alt="Profile photo" width={250} height={250} className="object-cover object-center h-full w-full" />
                    </motion.div>


                </CoolMode>
            </div>
        </header>
    )
}
