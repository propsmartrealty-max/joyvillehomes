import { Metadata } from 'next';
import Link from 'next/link';
import marketIntelligence from '@/data/latest-market-intelligence.json';
import geminiPuneSeo from '@/data/gemini-pune-seo.json';

export const metadata: Metadata = {
    title: {
        absolute: "Shapoorji Pallonji Pune Real Estate Market 2026 | 12 Projects, Price & ROI"
    },
    description:
        "Live 2026 Pune real estate intelligence & complete 12-project Shapoorji Pallonji portfolio across Hinjewadi Phase 1, Hadapsar SP Kingstown, Bavdhan Vanaha & Purandar.",
    keywords: [
        "Shapoorji Pallonji Pune",
        "Pune real estate market 2026",
        "Joyville Vyomora Hinjewadi",
        "SP Kingstown Hadapsar",
        "Vanaha Bavdhan township",
        "Shapoorji Treetopia Purandar",
        "Pune property trends",
        "best place to invest in Pune"
    ],
    alternates: {
        canonical: 'https://joyville-homes.com/pune-real-estate-market',
    }
};

export default function PuneRealEstateMarket() {
    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://joyville-homes.com" },
            { "@type": "ListItem", "position": 2, "name": "Pune Real Estate Market", "item": "https://joyville-homes.com/pune-real-estate-market" }
        ]
    };

    const faqLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": (geminiPuneSeo.faqs || []).map((f) => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": f.answer
            }
        }))
    };

    const datasetLd = {
        "@context": "https://schema.org",
        "@type": "Dataset",
        "name": "Shapoorji Pallonji Pune Real Estate Market & 12-Project Portfolio Dataset 2026",
        "description": geminiPuneSeo.ecosystemSummary,
        "url": "https://joyville-homes.com/pune-real-estate-market",
        "dateModified": geminiPuneSeo.generatedAt,
        "creator": {
            "@type": "Organization",
            "name": "Joyville Homes Pune — Shapoorji Pallonji Real Estate",
            "url": "https://joyville-homes.com"
        }
    };

    return (
        <main className="min-h-[100dvh] bg-neutral pt-24 pb-16 px-4 sm:px-6 lg:px-8">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetLd) }} />

            <div className="max-w-5xl mx-auto">
                <header className="mb-12">
                    <p className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
                        Pune Market Intelligence • Updated {marketIntelligence.meta.generated_at.slice(0, 10)}
                    </p>
                    <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">
                        {marketIntelligence.report.headline}
                    </h1>
                    <p className="text-lg md:text-xl text-primary/80 leading-relaxed mb-4">
                        {marketIntelligence.report.executive_summary}
                    </p>
                    <p className="text-base text-primary/75 leading-relaxed">
                        {geminiPuneSeo.ecosystemSummary}
                    </p>
                </header>

                <section className="bg-white rounded-2xl p-8 shadow-sm border border-black/5 mb-12">
                    <h2 className="text-2xl font-semibold mb-2 text-primary">Pune Growth Corridors &amp; Yield Matrix (2026)</h2>
                    <p className="text-primary/70 mb-6 text-sm">
                        Market Sentiment: <strong className="text-primary">{marketIntelligence.report.market_sentiment}</strong> across {marketIntelligence.meta.projects_covered} MahaRERA-registered Shapoorji Pallonji Pune developments.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        {(marketIntelligence.report.corridor_signals || []).map((signal) => (
                            <div key={signal.corridor} className="bg-neutral p-6 rounded-xl border border-black/5">
                                <h3 className="text-lg font-bold text-primary mb-2">{signal.corridor}</h3>
                                <div className="flex flex-wrap gap-4 text-xs font-semibold text-accent mb-3">
                                    <span>YoY Appreciation: {signal.yoy_appreciation}</span>
                                    <span>Rental Yield: {signal.rental_yield}</span>
                                </div>
                                <p className="text-sm text-primary/75 mb-3">{signal.key_catalyst}</p>
                                <p className="text-xs text-primary/70">
                                    <strong>Flagship Projects:</strong> {(signal.flagship_projects || []).join(', ')}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-black/5">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-primary/70 mb-3">
                            2026 Infrastructure Catalysts
                        </h3>
                        <ul className="list-disc pl-5 space-y-2 text-sm text-primary/80">
                            {(marketIntelligence.report.infrastructure_updates || []).map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="bg-white rounded-2xl p-8 shadow-sm border border-black/5 mb-12">
                    <h2 className="text-2xl font-serif text-primary mb-6">
                        Complete Shapoorji Pallonji Pune Portfolio (12 MahaRERA Projects)
                    </h2>
                    <div className="grid md:grid-cols-2 gap-5">
                        {(geminiPuneSeo.projects || []).map((proj) => (
                            <article key={proj.slug} className="bg-neutral rounded-xl p-5 border border-black/5">
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="text-lg font-bold text-primary">
                                        <Link href={`/projects/${proj.slug}`} className="hover:text-accent transition-colors">
                                            {proj.title}
                                        </Link>
                                    </h3>
                                    <span className="text-xs font-semibold text-accent whitespace-nowrap">{proj.price}</span>
                                </div>
                                <p className="text-xs text-primary/60 mb-2">{proj.corridor} • MahaRERA: {proj.rera}</p>
                                <p className="text-sm text-primary/80 leading-relaxed mb-3">{proj.aiOverviewAnswer}</p>
                                <Link href={`/projects/${proj.slug}`} className="text-xs font-semibold text-accent hover:underline">
                                    Explore {proj.title} Floor Plans &amp; Cost Sheet →
                                </Link>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="bg-white rounded-2xl p-8 shadow-sm border border-black/5 mb-12">
                    <h2 className="text-2xl font-serif text-primary mb-6">
                        Pune Buyer &amp; Investor FAQs (2026)
                    </h2>
                    <div className="space-y-5">
                        {(geminiPuneSeo.faqs || []).map((faq, idx) => (
                            <div key={idx} className="border-b border-black/5 pb-4 last:border-b-0 last:pb-0">
                                <h3 className="text-base font-semibold text-primary mb-2">{faq.question}</h3>
                                <p className="text-sm text-primary/80 leading-relaxed">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mb-12">
                    <h2 className="text-3xl font-serif text-primary mb-4">Why Invest with Shapoorji Pallonji?</h2>
                    <p className="text-primary/80 text-lg mb-6 leading-relaxed">
                        Shapoorji Pallonji Real Estate brings a 160+ year legacy of engineering excellence to the Pune market. Through the Joyville, Vanaha, SP Kingstown, and Treetopia developments, buyers gain MahaRERA-verified delivery, monolithic construction, and top-tier rental &amp; capital appreciation.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            href="/projects"
                            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-medium rounded-lg hover:bg-accent/90 transition-colors"
                        >
                            View All 12 Pune Projects
                        </Link>
                        <Link
                            href="/locality/hinjewadi"
                            className="inline-flex items-center justify-center px-6 py-4 bg-white text-primary border border-black/10 font-medium rounded-lg hover:border-accent transition-colors"
                        >
                            Hinjewadi Phase 1 Hub
                        </Link>
                        <Link
                            href="/locality/hadapsar"
                            className="inline-flex items-center justify-center px-6 py-4 bg-white text-primary border border-black/10 font-medium rounded-lg hover:border-accent transition-colors"
                        >
                            Hadapsar &amp; SP Kingstown Hub
                        </Link>
                    </div>
                </section>
            </div>
        </main>
    );
}
