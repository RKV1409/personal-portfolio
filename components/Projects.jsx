import { workData, workData2 } from "@/assets/assets"
import { motion } from "motion/react"
import Image from "next/image"
import Link from "next/link"


export default function Projects() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            id="work"
            className="w-full px-6 md:px-[12%] py-10 scroll-mt-20"
        >
            <motion.h4
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-center mb-2 text-base md:text-lg font-Ovo"
            >
                My Portfolio
            </motion.h4>

            <motion.h2
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-center text-3xl md:text-5xl font-Ovo"
            >
                My Latest Projects
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo text-sm md:text-base"
            >
                Welcome to my development portfolio! Explore a collection of projects showcasing my expertise in fullstack development.
            </motion.p>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="w-full flex flex-col items-center gap-8"
            >
                {workData.map((project, index) => (
                    <motion.div
                        whileHover={{ scale: 1.03 }}
                        key={index}
                        className="w-full max-w-6xl flex flex-col md:flex-row items-center md:items-start justify-between
                   rounded-3xl border border-gray-300 bg-transparent shadow-2xl
                    dark:hover:bg-darkHover hover:shadow-lg dark:hover:shadow-white
                   transition-all duration-500 p-6 md:p-10  hover:bg-lightHover hover:-translate-y-1 "
                    >
                        <Link
                            href={project.link}
                            target="_blank"
                            className="mt-2 w-full md:w-[40%] h-64 md:h-full mb-6 md:mb-0 cursor-pointer overflow-hidden rounded-lg flex items-center justify-center"
                        >
                            <div className="w-full h-full overflow-hidden rounded-lg group flex items-center justify-center">
                                <Image
                                    src={project.image1}
                                    alt={project.title}
                                    width={600}
                                    height={400}
                                    className="object-cover max-h-full max-w-full transform transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </Link>



                        <div className="w-full md:w-[60%] flex flex-col justify-between md:pl-10">
                            <Link href={project.link} target="_blank" className="hover:underline underline-offset-2">
                                <h2 className="text-xl md:text-3xl font-bold dark:text-white mb-2">{project.title}</h2>
                            </Link>
                            <p className="text-sm md:text-base font-medium text-gray-700 dark:text-white/80 mb-4">
                                {project.summary}
                            </p>
                            <div className="flex flex-wrap items-center gap-8 pt-4">
                                <Link
                                    href={project.github}
                                    target="_blank"
                                    className="text-sm font-medium text-gray-700 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300"
                                >
                                    GitHub
                                </Link>
                                <Link
                                    href={project.link}
                                    target="_blank"
                                    className="rounded-lg bg-black text-white dark:bg-white dark:text-black
                         hover:bg-purple-600 dark:hover:bg-purple-400 hover:text-white dark:hover:text-black
                         border border-transparent dark:border-white px-6 py-2 text-sm font-semibold transition-colors duration-300"
                                >
                                    Live Demo
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                ))}







            </motion.div>



        </motion.div>
    )
}

