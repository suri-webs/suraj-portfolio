"use client";

import { useState, useRef, ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { TypingAnimation } from "../ui/typing-animation";
import { TextAnimate } from "../ui/text-animate";
import { ShimmerButton } from "../ui/shimmer-button";

interface FormData {
    fullname: string;
    email: string;
    phone: string;
    message: string;
}

interface FormErrors {
    fullname?: string;
    email?: string;
    message?: string;
}

export default function Contact() {
    const form = useRef<HTMLFormElement>(null);

    const [formData, setFormData] = useState<FormData>({
        fullname: "",
        email: "",
        phone: "",
        message: "",
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const validateEmail = (email: string): boolean => /\S+@\S+\.\S+/.test(email);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.fullname.trim()) newErrors.fullname = "Fullname is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!validateEmail(formData.email)) newErrors.email = "Please enter a valid email";
        if (!formData.message.trim()) newErrors.message = "Message is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    };

    const sendEmail = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsSubmitting(true);
        const servicesId = "service_cbqfz5h";
        const tamplateId = "template_76x4m0k";
        const publicKey = "WtUMrrfRy-jvtckW4";

        emailjs
            .sendForm(servicesId, tamplateId, form.current!, publicKey)
            .then(
                () => {
                    console.log("SUCCESS!");
                    alert("Message sent successfully!");
                    setFormData({ fullname: "", email: "", phone: "", message: "" });
                },
                (error) => {
                    console.log("FAILED...", error.text);
                    alert("Something went wrong, please try again.");
                }
            )
            .finally(() => setIsSubmitting(false));
    };

    return (
        <section className="w-full min-h-screen flex gap-10 justify-center items-center py-16 bg-linear-to-b from-[#0a0a0f] via-[#1a0f2e] to-[#0a0a0f]">
            <div className="w-[85%] flex">
                <div className="w-[50%] pr-8">
                    <h1 className="text-5xl md:text-6xl font-bold">
                        <span className="gradient-text"><TypingAnimation>Let's Connect</TypingAnimation></span>
                    </h1>
                    <TextAnimate animation="slideUp" className="text-gray-300 mt-4" by="word">
                        Have a project in mind? I specialize in building modern, responsive web applications using React and JavaScript. Let&apos;s collaborate to create something amazing together.
                    </TextAnimate>
                </div>

                <div className="w-[50%]">
                    <div className="relative bg-linear-to-br from-purple-900/30 via-pink-900/20 to-purple-900/30 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-6 shadow-2xl">
                        <div className="absolute inset-0 bg-linear-to-br from-purple-500/10 to-pink-500/10 rounded-3xl blur-xl -z-10"></div>

                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <div>
                                <label htmlFor="fullname" className="block text-gray-400 text-sm mb-1.5">Fullname</label>
                                <input type="text" id="fullname" name="fullname" value={formData.fullname} onChange={handleChange} placeholder="Full name is required" className="w-full bg-gray-900/50 border border-purple-500/20 rounded-lg px-4 py-2.5 text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" />
                                {errors.fullname && <p className="text-red-400 text-xs mt-1">{errors.fullname}</p>}
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="email" className="block text-gray-400 text-sm mb-1.5">Email</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email is required" className="w-full bg-gray-900/50 border border-purple-500/20 rounded-lg px-4 py-2.5 text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" />
                                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-gray-400 text-sm mb-1.5">Phone</label>
                                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter Your Number" className="w-full bg-gray-900/50 border border-purple-500/20 rounded-lg px-4 py-2.5 text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-gray-400 text-sm mb-1.5">Message</label>
                                <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Message is required" rows={3} className="w-full bg-gray-900/50 border border-purple-500/20 rounded-lg px-4 py-2.5 text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none transition-all" />
                                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                            </div>

                            <ShimmerButton type="submit" disabled={isSubmitting} className="w-fit px-12 shadow-2xl">
                                <span className="text-sm font-medium text-black lg:text-lg">
                                    {isSubmitting ? "Sending..." : "Submit"}
                                </span>
                            </ShimmerButton>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
