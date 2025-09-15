import { IoIosArrowRoundForward } from "react-icons/io";
import schedule from "../assets/stats.webp";

export default function ScheduleSection() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="flex flex-col items-center justify-between gap-12 md:flex-row md:gap-24">
          {/* left */}
          <div className="w-full md:w-1/2">
            <img
              src={schedule}
              alt="schedule image"
              className="h-auto w-full"
            />
          </div>
          {/* right */}
          <div className="w-full md:w-1/2">
            <p className="font-semibold text-orange-500">SCHEDULE</p>
            <h2 className="mt-4 mb-6 text-3xl font-bold md:text-4xl">
              Streamline Your Business <br /> With Smart Scheduling Solutions
            </h2>
            <p className="mb-8 text-gray-600">
              Efficiently manage your appointments and tasks with our intuitive
              scheduling tools. Designed to enhance productivity and ensure you
              never miss a beat, our solutions adapt to your unique business
              needs.
            </p>
            <a
              href=""
              className="flex items-center gap-2 font-semibold text-blue-500 transition-all hover:gap-4"
            >
              Explore scheduling features
              <IoIosArrowRoundForward className="size-8" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
