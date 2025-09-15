import heroImage from "../assets/hero-image.png";
import { fadeIn, textVariant } from "../utils/motion";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <>
      <section
        id="home"
        className="container mx-auto flex flex-col items-center justify-between px-4 pt-44 pb-6 sm:px-6 md:flex-row lg:px-8"
      >
        {/* left column */}
        <div className="w-full space-y-8 md:w-1/2">
          {/* star badge */}
          <motion.div
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            whileInView="show"
          >
            <div className="group flex w-fit cursor-pointer items-center gap-2 rounded-full bg-gray-50 px-4 py-2 transition-colors hover:bg-gray-100">
              <span className="text-blue-600 transition-transform group-hover:scale-110 group-hover:text-amber-300">
                ★
              </span>
              <span className="text-sm font-medium">
                Jump start your growth
              </span>
            </div>
          </motion.div>

          {/* heading */}
          <motion.h1
            variants={textVariant(0.3)}
            initial="hidden"
            whileInView="show"
            className="text-4xl leading-tight font-bold md:text-5xl lg:text-6xl"
          >
            We boost the growth for{" "}
            <span className="relative inline-block text-blue-600">
              Startup to Fortune 500
              <span className="absolute bottom-0 left-0 h-0.5 w-full bg-blue-200/60"></span>
            </span>
            Companies
            <span className="ml-2 inline-block animate-pulse">⏰</span>
          </motion.h1>
          <motion.p
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            whileInView="show"
            className="max-w-xl text-lg text-gray-600 md:text-xl"
          >
            Get the most accurate leads, sales people training and conversions,
            tools and more - all within the same one billing.
          </motion.p>
          <motion.div
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            whileInView="show"
            className="flex max-w-md gap-3"
          >
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 rounded-xl border border-gray-200 px-6 py-4 transition-all focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
            <button className="cursor-pointer rounded-xl bg-blue-600 px-8 py-4 text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-300">
              →
            </button>
          </motion.div>
        </div>

        {/* right col */}
        <motion.div
          variants={fadeIn("left", 0.5)}
          initial="hidden"
          whileInView="show"
          className="mt-16 w-full pl-0 md:mt-0 md:w-1/2 md:pl-12"
        >
          <div className="relative">
            <img
              src={heroImage}
              alt="Hero image"
              className="relative z-10 rounded-lg transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>
        </motion.div>
      </section>
    </>
  );
}
