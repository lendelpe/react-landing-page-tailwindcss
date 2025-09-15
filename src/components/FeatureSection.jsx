export default function FeatureSection() {
  const features = [
    {
      icon: "🔍",
      title: "Find out what you need",
      description: "We present you a proposal and discuss nitty-gritty like",
    },
    {
      icon: "⚙️",
      title: "Work out the details",
      description: "Communication protocols apart from engagement models",
    },
    {
      icon: "🚀",
      title: "We get to work fast",
      description: "Protocols apart from engage models, pricing billing",
    },
  ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-16">
        {/* heading text */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold">
            How can we help your business?
          </h2>
          <p className="text-gray-600">
            When you resell besnik, you build trust and increase
          </p>
        </div>
        {/* features boxes */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-6 text-center"
            >
              <div
                className="mb-6 flex h-24 w-24 items-center justify-center rounded-full"
                style={{
                  backgroundColor:
                    index === 0
                      ? "#f1effd"
                      : index === 1
                        ? "#fee7e7"
                        : "#fff3e4",
                }}
              >
                <div className="text-3xl">{feature.icon}</div>
              </div>
              <h3 className="mb-3 text-2xl font-medium">{feature.title}</h3>
              <p className="text-center text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* button */}
        <div className="text-center mt-12">
          <button className="relative cursor-pointer rounded-full bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700">
            Become a Partner
            <div className="absolute -z-10 w-full h-full rounded-full bg-blue-600/30 blur-xl top-0 left-0"></div>
          </button>
        </div>
      </section>
    </>
  );
}
