import { HiArrowRight } from "react-icons/hi";

export default function NewsletterSection() {
  return (
    <>
      <section
        id="newsletter"
        className="container mx-auto px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="overflow-hidden rounded-2xl bg-blue-600">
          <div className="relative px-6 py-16 md:px-16 md:py-24">
            {/* gradient bg */}
            <div className="clip-path-slant absolute top-0 right-0 hidden h-full w-1/2 bg-blue-700 md:block"></div>

            <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-12">
              {/* left content */}
              <div className="max-w-lg text-center text-white md:text-left">
                <h2 className="mb-4 text-2xl font-medium sm:text-3xl lg:text-4xl">
                  Subscribe newsletter
                </h2>
                <p className="text-sm text-blue-100 sm:text-base">
                  Best cooks and best delivery guys all at your service. Hot
                  tasty food
                </p>
              </div>

              {/* right content */}
              <div className="flex flex-col gap-4 sm:flex-row sm:gap-0">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full rounded-xl bg-white px-4 py-3 focus:outline-none sm:w-auto sm:rounded-none sm:rounded-l-xl sm:rounded-r-none sm:px-6 sm:py-4 md:w-80"
                />
                <button className="flex w-full cursor-pointer gap-2 rounded-xl bg-green-500 px-6 py-3 text-white sm:w-auto sm:rounded-l-none sm:rounded-r-lg sm:px-8 sm:py-4">
                  <span>Discover</span>
                  <HiArrowRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
