
const trustItems = [
  {
    title: "Secure API Keys",
    style: "from-[#087bff] via-[#062a70] to-[#030916]",
    className: "row-span-2",
  },
  {
    title: "Usage Tracking & Analytics",
    style: "from-[#05204e] via-[#073d94] to-[#020711]",
  },
  {
    title: "Batch Processing",
    style: "from-[#020b20] via-[#071c4b] to-[#020711]",
  },
];

export default function ApiTrust() {
  return (
    <section className="bg-[var(--color-canvas)] px-5 py-16 text-[var(--color-text)] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="mb-9 text-2xl tracking-[-0.035em] sm:text-3xl">
          Built on TRUST
        </h2>

        <div className="grid auto-rows-[150px] gap-4 sm:grid-cols-2 sm:auto-rows-[190px]">
          {trustItems.map((item) => (
            <a
              key={item.title}
              href="#api-pricing"
              className={`group relative flex overflow-hidden rounded-xl border border-[#1766d9]/60 bg-gradient-to-br text-white ${item.style} ${item.className}`}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(30deg, transparent 48%, #168bff 49%, transparent 50%), linear-gradient(150deg, transparent 48%, #168bff 49%, transparent 50%)",
                  backgroundSize: "58px 58px",
                }}
              />

              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,116,255,.38),transparent_70%)] transition duration-500 group-hover:scale-110" />

              <span className="relative z-10 mt-auto ml-auto p-5 text-sm text-white">
                {item.title}
                <span className="ml-1">↗</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
