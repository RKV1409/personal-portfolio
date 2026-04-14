import { assets } from "@/assets/assets";
import Image from "next/image";
import { motion } from "motion/react"
import { BsLinkedin } from "react-icons/bs";
import { FaGithubSquare } from "react-icons/fa";

export default function Header() {
    return (
        <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4 pt-40">
            <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
            >
                <Image src={assets.profile_img} className="rounded-full w-32 h-32 overflow-hidden " alt="" />
            </motion.div>
            <motion.h3
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo">
                Hi! I'm Ritik Kumar Verma
                <Image src={assets.hand_icon} className="w-6" alt="" />
            </motion.h3>

            <motion.h1
                initial={{ y: -30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo">
                React & Next.js Fullstack Developer from India.
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="max-w-2xl mx-auto font-Ovo">
                I am a Fullstack Web Developer from Kanpur, India — 3+ years of experience
                delivering scalable solutions at Infosys using React, Next.js, and modern web technologies.
            </motion.p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
                <motion.a
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1 }}
                    href="#contact"
                    className="dark:bg-transparent px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2"
                >
                    Contact me
                    <Image src={assets.right_arrow_white} className="w-4" alt="" />
                </motion.a>

                <motion.a
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    href="/Ritik Kumar Verma Resume.pdf" download
                    className="dark:text-black bg-white px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2"
                >
                    my resume
                    <Image src={assets.download_icon} className="w-4" alt="" />
                </motion.a>

                <motion.a
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    viewport={{ once: false }}
                    className="bg-white p-4 text-gray-700 flex items-center gap-2 rounded-full shadow-xl cursor-pointer focus:scale-110
                                 hover:scale-[1.15] hover:text-gray-950  active:scale-105 transition dark:bg-white/10 dark:text-white/60"
                    href="https://www.linkedin.com/in/ritik-kumar-verma-310459225/"
                    target="_blank"
                >
                    <BsLinkedin />
                </motion.a>

                <motion.a
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    viewport={{ once: false }}
                    className="bg-white p-4 text-gray-700 flex items-center gap-2 text-[1.20rem] rounded-full shadow-xl cursor-pointer focus:scale-110
                                hover:scale-[1.15] hover:text-gray-950  active:scale-105 transition dark:bg-white/10 dark:text-white/60"
                    href="https://github.com/RKV1409"
                    target="_blank"
                >
                    <FaGithubSquare />
                </motion.a>
            </div>
        </div>
    )
}