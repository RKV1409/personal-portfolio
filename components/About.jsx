import { assets, infoList, toolsData } from "@/assets/assets";
import Image from "next/image";
import { motion } from "motion/react"

export default function About({ isDarkMode }) {

    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            id="about" className="w-full px-[12%] py-10 scroll-mt-20 mt-36">
            <motion.h4
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-center mb-2 text-lg font-Ovo">
                Introduction
            </motion.h4>
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-center text-5xl font-Ovo">
                About me
            </motion.h2>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="w-64 sm:w-80 rounded-3xl max-w-none">
                    <Image src={assets.user_image} alt="" className="w-full rounded-3xl" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex-1">
                    <p className="mb-10 max-w-2xl font-Ovo">
                        I’m a Full-stack Web Developer with over 3 years of experience
                        building responsive, high-performance applications using React,
                        Next.js, and Node.js. I specialize in crafting intuitive user
                        interfaces and streamlining development through automated testing
                        and clean architecture, ensuring faster delivery and better user
                        retention. My expertise spans RESTful APIs, CI/CD pipelines, and
                        databases like MongoDB, MySQL, and Firebase, enabling me to deliver
                        scalable, end-to-end solutions across the stack. Currently, I’m contributing
                        to enterprise-grade projects at Infosys, where I’ve honed my ability to solve
                        complex problems with precision and efficiency

                    </p>

                    <motion.ul
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
                        {infoList.map(({ icon, iconDark, title, description }, index) => (
                            <motion.li
                                whileHover={{ scale: 1.05 }}
                                key={index} className="dark:border-white dark:hover:shadow-white dark:hover:bg-darkHover/50 hover:bg-lightHover hover:-translate-y-1 duration-500 hover:shadow-black border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer">
                                <Image src={isDarkMode ? iconDark : icon} alt={title} className="w-7 mt-3" />
                                <h3 className="my-4 font-semibold text-gray-700 dark:text-white">{title}</h3>
                                {/* <p className="text-gray-600 text-sm">{description}</p> */}
                                <p
                                    className="text-gray-600 text-sm dark:text-white/80"
                                    dangerouslySetInnerHTML={{ __html: description }}
                                ></p>
                            </motion.li>
                        ))}
                    </motion.ul>

                    <motion.h4
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1.3, duration: 0.5 }}
                        className="my-6 text-gray-700 font-Ovo dark:text-white/80">
                        Tools I use
                    </motion.h4>
                    <motion.ul
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 1.5, duration: 0.6 }}
                        className="flex items-center gap-3 sm:gap-5">
                        {toolsData.map((ToolIcon, index) => (
                            <motion.li
                                whileHover={{ scale: 1.1 }}
                                key={index} className="flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500">
                                <Image src={ToolIcon} alt="Tool" className="w-5 sm:w-7" />
                            </motion.li>
                        ))}
                    </motion.ul>

                </motion.div>
            </motion.div>
        </motion.div>
    )
}