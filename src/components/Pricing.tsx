import { Check, Sparkles } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const plans = [
  { d: "1 Month", price: 800, original: null, perks: ["All facilities", "₹500 refundable deposit"] },
  { d: "3 Months", price: 2099, original: 2400, perks: ["Save ₹301", "Best for short-term goals"] },
  { d: "6 Months", price: 4099, original: 4800, perks: ["Save ₹701", "Most popular"] , popular: true},
  { d: "9 Months", price: 5799, original: 7200, perks: ["Save ₹1401", "Long-term prep"] },
  { d: "12 Months", price: 7499, original: 9600, perks: ["Save ₹2101", "Best Value"] , best: true},
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-accent/30 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            New Year Offer 2026
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-ink">
            Best Value <span className="text-primary">Plans</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Transparent pricing. No hidden charges. ₹500 refundable deposit (returned when you leave).
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {plans.map((p) => (
            <div
              key={p.d}
              className={`relative rounded-2xl p-6 border transition-all hover:-translate-y-1 hover:shadow-elegant ${
                p.popular
                  ? "bg-gradient-cyan text-primary-foreground border-transparent shadow-elegant"
                  : "bg-card border-border hover:border-primary/40"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Popular
                </div>
              )}
              {p.best && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[oklch(var(--whatsapp))] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Best Value
                </div>
              )}
              <div className={`text-sm font-medium ${p.popular ? "text-white/80" : "text-muted-foreground"}`}>{p.d}</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-bold font-display">₹{p.price.toLocaleString()}</span>
                {p.original && (
                  <span className={`line-through text-sm ${p.popular ? "text-white/60" : "text-muted-foreground"}`}>
                    ₹{p.original}
                  </span>
                )}
              </div>
              <ul className="mt-5 space-y-2">
                {p.perks.map((x) => (
                  <li key={x} className="flex items-start gap-2 text-sm">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${p.popular ? "text-accent" : "text-primary"}`} />
                    <span className={p.popular ? "text-white/95" : ""}>{x}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(`Hi, I'd like to book the ${p.d} plan (₹${p.price}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 block text-center w-full px-4 py-2.5 rounded-full font-semibold text-sm transition-all ${
                  p.popular
                    ? "bg-white text-primary hover:bg-accent hover:text-accent-foreground"
                    : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                Book Seat
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#register"
            className="inline-flex items-center gap-2 bg-gradient-cyan text-primary-foreground px-8 py-4 rounded-full font-semibold shadow-elegant hover:shadow-glow transition-all hover:-translate-y-0.5"
          >
            Book Your Seat Now
          </a>
          <p className="mt-3 text-xs text-muted-foreground">⚡ Limited Seats Available · Hurry!</p>
        </div>
      </div>
    </section>
  );
}
