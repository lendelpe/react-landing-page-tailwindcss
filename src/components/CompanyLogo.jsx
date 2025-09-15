import slack from "../assets/slack.png";
import amazon from "../assets/amazon.png";
import woocommerce from "../assets/woocommerce.png";
import meundies from "../assets/meundies.png";
import sitepoint from "../assets/sitepoint.png";

export default function CompanyLogo() {
  const logos = [slack, amazon, woocommerce, meundies, sitepoint];
  return (
    <>
      <div className="container mx-auto flex w-full flex-col gap-8 items-start overflow-hidden py-20 sm:flex-row sm:items-center">
        <div className="z-10 w-[300px] shrink-0 border-l-4 border-blue-500 bg-white px-5 py-2 text-left text-xl font-semibold text-gray-600 sm:text-base">
          Proud partner at <br /> Hubspot & Segment
        </div>

        <div className="animate-marquee flex whitespace-nowrap">
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt="company logo"
              className="mx-12 h-8 w-36 object-contain opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0"
            />
          ))}

          {/* duplicate logos */}
          {logos.map((logo, index) => (
            <img
              key={`duplicate-${index}`}
              src={logo}
              alt="company logo"
              className="mx-12 h-8 w-36 object-contain opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0"
            />
          ))}
        </div>
      </div>
    </>
  );
}
