const plans = [
  { name: "FREE", price: "₹XXX/month", features: ["Blah Blah", "Blah Blah Blah Blah", "Blah Blah Blah", "Blah Blah Blah Blah", "Blah Blah"] },
  { name: "INDIVIDUAL", price: "₹XXX/month", featured: true, features: ["Blah Blah", "Blah Blah Blah Blah", "Blah Blah Blah", "Blah Blah Blah Blah", "Blah Blah"] },
  { name: "ENTERPRISE", price: "₹XXXX/month", features: ["Blah Blah", "Blah Blah Blah Blah", "Blah Blah Blah", "Blah Blah Blah Blah", "Blah Blah"] },
];

export default function ApiPricing() {
  return (
    <section id="api-pricing" className="bg-[#141414] px-5 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1050px]">
        <div className="text-center">
          <h2 className="text-2xl tracking-[-0.035em] sm:text-3xl">Pricing</h2>
          <p className="mx-auto mt-4 max-w-[500px] text-xs leading-relaxed text-white/45">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo sed nulla consequat tincidunt.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-[850px] gap-5 sm:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`rounded-xl border bg-black p-5 ${plan.featured ? "border-[#0877ff] shadow-[0_0_28px_rgba(0,102,255,.12)]" : "border-transparent"}`}>
              <p className="text-xs text-white/75">{plan.name}</p>
              <p className="mt-1 text-lg">{plan.price}</p>
              <a href="mailto:sales@nito.ai" className={`mt-4 flex h-9 items-center justify-center rounded-full text-xs ${plan.featured ? "bg-[#086bff] text-white" : "bg-[#e6e6e6] text-black"}`}>Get ↗</a>
              <ul className="mt-5 space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={`${feature}-${index}`} className="flex items-start gap-2 text-[10px] leading-tight text-white/70">
                    <span className={index < 2 ? "text-[#0877ff]" : "text-red-500"}>{index < 2 ? "✓" : "×"}</span>{feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
