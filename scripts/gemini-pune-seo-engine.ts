import fs from 'fs';
import path from 'path';
import { google } from 'googleapis';
import { projects } from '../src/data/projects';

const SITE_URL = 'https://joyville-homes.com';
const GSC_SITE = 'sc-domain:joyville-homes.com';

interface GscQueryRow {
    query: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
}

interface GeminiPuneProjectSeo {
    slug: string;
    title: string;
    corridor: string;
    price: string;
    rera: string;
    canonicalUrl: string;
    serpHeadline: string;
    aiOverviewAnswer: string;
    topKeywords: string[];
}

interface GeminiPuneFaq {
    question: string;
    answer: string;
    canonicalUrl: string;
    project?: string;
}

export interface GeminiPuneSeoPayload {
    generatedAt: string;
    model: string;
    gscInsights: {
        connected: boolean;
        topQueries: GscQueryRow[];
    };
    ecosystemSummary: string;
    projects: GeminiPuneProjectSeo[];
    faqs: GeminiPuneFaq[];
}

function loadGeminiKey(): string | undefined {
    if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
    const envPath = path.join(process.cwd(), '.env.local');
    if (fs.existsSync(envPath)) {
        const match = fs.readFileSync(envPath, 'utf-8').match(/^GEMINI_API_KEY=(.+)$/m);
        if (match) return match[1].trim().replace(/^["']|["']$/g, '');
    }
    return undefined;
}

async function fetchGscTopQueries(): Promise<{ connected: boolean; topQueries: GscQueryRow[] }> {
    const keyPath = path.join(process.cwd(), 'service_account.json');
    if (!fs.existsSync(keyPath)) {
        return { connected: false, topQueries: [] };
    }
    try {
        const auth = new google.auth.GoogleAuth({
            keyFile: keyPath,
            scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
        });
        const searchconsole = google.searchconsole({ version: 'v1', auth });
        const endDate = new Date().toISOString().slice(0, 10);
        const startDate = new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10);
        const res = await searchconsole.searchanalytics.query({
            siteUrl: GSC_SITE,
            requestBody: {
                startDate,
                endDate,
                dimensions: ['query'],
                rowLimit: 25,
            },
        });
        const rows = (res.data.rows || []).map(r => ({
            query: r.keys?.[0] || '',
            clicks: r.clicks || 0,
            impressions: r.impressions || 0,
            ctr: Number(((r.ctr || 0) * 100).toFixed(2)),
            position: Number((r.position || 0).toFixed(1)),
        }));
        return { connected: true, topQueries: rows };
    } catch (err) {
        console.warn(`⚠️ GSC Search Analytics skipped: ${(err as Error).message}`);
        return { connected: false, topQueries: [] };
    }
}

async function runGeminiPuneSeoEngine() {
    console.log('🚀 Running Gemini Pune Ecosystem SEO Engine (12 Projects)...');
    const apiKey = loadGeminiKey();
    const gscInsights = await fetchGscTopQueries();
    if (gscInsights.connected) {
        console.log(`📊 GSC Connected: Loaded ${gscInsights.topQueries.length} live search queries.`);
    }

    const portfolioContext = projects.map(p => ({
        slug: p.slug,
        title: p.title,
        location: p.location,
        price: p.price,
        type: p.type,
        status: p.status,
        rera: p.reraNumber[0] || '',
        canonicalUrl: `${SITE_URL}/projects/${p.slug}`,
    }));

    const gscSnippet = gscInsights.topQueries.length > 0
        ? `Top GSC Queries (28d): ${gscInsights.topQueries.slice(0, 12).map(q => `"${q.query}" (imp:${q.impressions}, pos:${q.position}, ctr:${q.ctr}%)`).join(', ')}`
        : 'Focus queries: Shapoorji Pallonji Pune, Joyville Vyomora Hinjewadi, Joyville Sensorium, Joyville Hadapsar Annexe, SP Kingstown Hadapsar, Wildernest, Tree Clouds, The Vastion, Vanaha Bavdhan, Vanaha Golfland, Vanaha Springs, Shapoorji Treetopia Purandar.';

    let parsedOutput: {
        ecosystemSummary: string;
        projects: GeminiPuneProjectSeo[];
        faqs: GeminiPuneFaq[];
    } | null = null;

    if (apiKey) {
        const prompt = `You are a Principal Technical SEO & Google AI Overviews Strategist for Shapoorji Pallonji Real Estate Pune (joyville-homes.com).
Portfolio (all 12 Pune projects, preserve exact slug, title, price, rera, canonicalUrl):
${JSON.stringify(portfolioContext, null, 2)}

${gscSnippet}

Generate ONLY valid JSON matching this schema:
{
  "ecosystemSummary": "3-sentence authoritative summary of Shapoorji Pallonji's 12 MahaRERA-registered Pune developments across Hinjewadi Phase 1, Hadapsar/SP Kingstown, Bavdhan/Vanaha, and Purandar.",
  "projects": [
    {
      "slug": "exact slug from input",
      "title": "exact title from input",
      "corridor": "Hinjewadi Phase 1 | Hadapsar & SP Kingstown | Bavdhan | Purandar",
      "price": "exact price from input",
      "rera": "exact rera from input",
      "canonicalUrl": "exact canonicalUrl from input",
      "serpHeadline": "Compelling <=65 char Google SERP headline with price & location",
      "aiOverviewAnswer": "45-60 word factual Google Featured Snippet / AI Overview summary including carpet/config, price, RERA, and key Pune landmark.",
      "topKeywords": ["5 exact-match high-intent Pune buyer keywords"]
    }
  ],
  "faqs": [
    {
      "question": "High-intent Pune buyer question covering pricing, MahaRERA, possession, Metro Line 3, or ROI",
      "answer": "40-65 word factual direct answer",
      "canonicalUrl": "most relevant https://joyville-homes.com/... URL",
      "project": "optional project title"
    }
  ]
}
Include ALL 12 projects in "projects" and 10 high-intent FAQs in "faqs".`;

        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 20000);
            const res = await fetch(
                'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
                {
                    method: 'POST',
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        'x-goog-api-key': apiKey,
                    },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: { responseMimeType: 'application/json' },
                    }),
                }
            );
            clearTimeout(timer);
            if (res.ok) {
                const data = (await res.json()) as {
                    candidates?: { content?: { parts?: { text?: string }[] } }[];
                };
                const raw = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
                const cleaned = raw.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();
                parsedOutput = JSON.parse(cleaned);
                console.log(`✅ Gemini synthesized ${parsedOutput?.projects?.length || 0} project SEO profiles & ${parsedOutput?.faqs?.length || 0} FAQs.`);
            } else {
                console.warn(`⚠️ Gemini returned HTTP ${res.status}; using deterministic portfolio fallback.`);
            }
        } catch (err) {
            console.warn(`⚠️ Gemini Pune SEO Engine fallback (${(err as Error).message})`);
        }
    }

    if (!parsedOutput || !Array.isArray(parsedOutput.projects) || parsedOutput.projects.length === 0) {
        parsedOutput = {
            ecosystemSummary:
                'Shapoorji Pallonji Real Estate offers 12 MahaRERA-registered residential developments across Pune’s highest-appreciating corridors: Hinjewadi Phase 1 (Joyville Vyomora, Joyville Sensorium), Hadapsar & SP Kingstown (Joyville Hadapsar Annexe, Celestia, Skyluxe Edition, Wildernest, Tree Clouds, The Vastion), Bavdhan (Vanaha, Vanaha Golfland, Vanaha Springs), and Purandar (Shapoorji Pallonji Treetopia NA plots), ranging from ₹65 Lakhs to ₹4.70 Cr+.',
            projects: portfolioContext.map(p => ({
                slug: p.slug,
                title: p.title,
                corridor: p.location,
                price: p.price,
                rera: p.rera,
                canonicalUrl: p.canonicalUrl,
                serpHeadline: `${p.title} ${p.location.split(',')[0]} | ${p.price}`,
                aiOverviewAnswer: `${p.title} by Shapoorji Pallonji in ${p.location} offers ${p.type} (${p.status}) priced at ${p.price}. Registered under MahaRERA ${p.rera}, it delivers verified construction quality and strong Pune rental/capital appreciation.`,
                topKeywords: [
                    p.title,
                    `${p.title} price`,
                    `${p.title} RERA`,
                    `Shapoorji Pallonji ${p.location.split(',')[0]}`,
                    `${p.title} floor plan`,
                ],
            })),
            faqs: [
                {
                    question: 'Which Shapoorji Pallonji projects are available in Pune in 2026?',
                    answer:
                        'Shapoorji Pallonji offers 12 MahaRERA-registered projects in Pune across Hinjewadi Phase 1, Hadapsar / SP Kingstown, Bavdhan (Vanaha), and Purandar (Treetopia NA plots), spanning 1, 2, 3, 4 & 5 BHK apartments, duplexes, villaments, and villa plots from ₹65 Lakhs to ₹4.70 Cr+.',
                    canonicalUrl: `${SITE_URL}/projects`,
                },
            ],
        };
    }

    const payload: GeminiPuneSeoPayload = {
        generatedAt: new Date().toISOString(),
        model: apiKey ? 'gemini-3.5-flash-lite' : 'deterministic-fallback',
        gscInsights,
        ecosystemSummary: parsedOutput.ecosystemSummary,
        projects: parsedOutput.projects,
        faqs: parsedOutput.faqs,
    };

    const outPath = path.join(process.cwd(), 'src', 'data', 'gemini-pune-seo.json');
    fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + '\n');
    console.log(`✅ Saved Gemini Pune SEO Matrix to ${outPath}`);
}

runGeminiPuneSeoEngine().catch(console.error);
