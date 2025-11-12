import { assets, workData2 } from "@/assets/assets"
import { motion } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { FaGithub } from 'react-icons/fa';


export default function Projects2({ isDarkMode }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            id="work"
            className="w-full px-6 md:px-[12%] py-10 scroll-mt-20"
        >


            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="grid grid-cols-12 gap-14"
            >

                {workData2.map((project, index) => (
                    <div className="col-span-6" key={index}>
                        <motion.div
                            whileHover={{ scale: 1.03 }}

                            className="w-full max-w-6xl flex flex-col items-center justify-start
    rounded-3xl border border-gray-300 bg-transparent shadow-2xl
    dark:hover:bg-darkHover hover:shadow-lg dark:hover:shadow-white
    transition-all duration-500 p-6 md:p-10 hover:bg-lightHover hover:-translate-y-1"
                        >
                            <Link href={project.link} target="_blank" className="w-full cursor-pointer overflow-hidden rounded-lg">
                                <Image
                                    src={project.image1}
                                    alt={project.title}
                                    width={600}
                                    height={400}
                                    className="w-full h-auto"
                                />
                            </Link>

                            <div className="w-full flex flex-col items-start justify-between mt-6">
                                <Link href={project.link} target="_blank" className="hover:underline underline-offset-2">
                                    <h2 className="my-2 w-full text-left text-4xl font-bold">{project.title}</h2>
                                </Link>
                                <div className="flex flex-wrap items-center gap-52 pt-4">

                                    <Link href={project.github} target="_blank" className="w-10">
                                        <FaGithub className=" w-8 h-8  transition duration-300" />
                                    </Link>
                                    <Link
                                        href={project.link}
                                        target="_blank"
                                        className="rounded-lg bg-black text-white dark:bg-white dark:text-black
                         hover:bg-purple-600 dark:hover:bg-purple-400 hover:text-white dark:hover:text-black
                         border border-transparent dark:border-white px-6 py-2 text-sm font-semibold transition-colors duration-500"
                                    >
                                        Live Demo
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                ))}


            </motion.div>

            <motion.a
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                href="https://github.com/RKV1409" target="_blank" className="dark:text-white dark:border-white dark:hover:bg-darkHover w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto my-20 hover:bg-lightHover duration-500">
                Show more <Image src={isDarkMode ? assets.right_arrow_bold_dark : assets.right_arrow_bold} alt="Right arrow" className="w-4" />

            </motion.a>
        </motion.div >
    )
}



