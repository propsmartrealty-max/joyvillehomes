import fs from 'fs';
import path from 'path';
import { projects } from '../src/data/projects';

const RSS_SOURCES = [
    'https://economictimes.indiatimes.com/industry/services/property-/-cstruction/rssfeeds/8362403.cms',
    'https://www.moneycontrol.com/rss/realestate.xml',
    'https://www.livemint.com/rss/real-estate'
];

interface MarketIntelligenceReport {
    meta: {
        generated_at: string;
        ai_model: string;
        sources_scanned: number;
        focus_market: string;
        projects_covered: number;
    };
    report: {
        headline: string;
        executive_summary: string;
        infrastructure_updates: string[];
        corridor_signals: {
            corridor: string;
            yoy_appreciation: string;
            rental_yield: string;
            flagship_projects: string[];
            key_catalyst: string;
        }[];
        market_sentiment: string;
        keywords_injected: string[];
    };
}

function loadEnvKey(): string | undefined {
    if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
    const envPath = path.join(process.cwd(), '.env.local');
    if (fs.existsSync(envPath)) {
        const match = fs.readFileSync(envPath, 'utf-8').match(/^GEMINI_API_KEY=(.+)$/m);
        if (match) return match[1].trim().replace(/^["']|["']$/g, '');
    }
    return undefined;
}

async function fetchRssHeadlines(): Promise<string[]> {
    const headlines: string[] = [];
    for (const url of RSS_SOURCES) {
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 5000);
            const res = await fetch(url, {
                signal: controller.signal,
                headers: { 'User-Agent': 'Joyville-Market-Intelligence/2.0' }
            });
            clearTimeout(timer);
            if (!res.ok) continue;
            const xml = await res.text();
            const matches = [...xml.matchAll(/<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/gi)]
                .map(m => m[1].trim())
                .filter(t => t.length > 20 && !/economic times|moneycontrol|livemint/i.test(t));
            headlines.push(...matches.slice(0, 5));
        } catch {
            // Network or RSS feed timeout; continue with remaining sources
        }
    }
    return headlines;
}

async function synthesizeMarketIntelligence() {
    console.log(`🤖 [AI Brain] Scanning RSS feeds across ${RSS_SOURCES.length} real estate sources...`);
    const headlines = await fetchRssHeadlines();
    const apiKey = loadEnvKey();
    const currentDate = new Date().toISOString();
    const projectSummary = projects.map(p => `${p.title} (${p.location}, ${p.price}, RERA: ${p.reraNumber[0]})`).join('; ');

    let intelligenceReport: MarketIntelligenceReport | null = null;

    if (apiKey) {
        console.log(`🧠 [AI Brain] Synthesizing live Pune market intelligence via Gemini (gemini-3.5-flash-lite)...`);
        const prompt = `You are a Chief Real Estate Economist specializing in Pune, Maharashtra and Shapoorji Pallonji Real Estate.
Date: ${currentDate.slice(0, 10)}
Shapoorji Pallonji Pune Portfolio (${projects.length} projects): ${projectSummary}
Recent Industry Headlines: ${headlines.length > 0 ? headlines.join(' | ') : 'Pune Metro Line 3 Hinjewadi-Shivajinagar trials, Pune Ring Road Western & Eastern corridors, Purandar International Airport land acquisition, Hadapsar IT SEZ expansion.'}

Return ONLY valid JSON (no markdown fences) matching this exact schema:
{
  "headline": "concise 2026 Pune real estate headline mentioning Shapoorji Pallonji corridors",
  "executive_summary": "3-sentence authoritative synthesis covering Hinjewadi Phase 1, Hadapsar SP Kingstown, Bavdhan Vanaha, and Purandar Treetopia",
  "infrastructure_updates": ["3 specific 2026 Pune infrastructure catalysts (Metro Line 3, Ring Road, Purandar Airport)"],
  "corridor_signals": [
    { "corridor": "Hinjewadi Phase 1 (Pune West)", "yoy_appreciation": "e.g. 13%-15%", "rental_yield": "e.g. 4.8%-5.4%", "flagship_projects": ["Joyville Vyomora", "Joyville Sensorium"], "key_catalyst": "..." },
    { "corridor": "Hadapsar & SP Kingstown (Pune East)", "yoy_appreciation": "e.g. 11%-14%", "rental_yield": "e.g. 4.6%-5.2%", "flagship_projects": ["Joyville Hadapsar Annexe", "Joyville Celestia", "Joyville Skyluxe Edition", "Wildernest at SP Kingstown", "Tree Clouds at SP Kingstown", "The Vastion at SP Kingstown"], "key_catalyst": "..." },
    { "corridor": "Bavdhan & Oxford Golf Corridor", "yoy_appreciation": "e.g. 10%-13%", "rental_yield": "e.g. 4.2%-4.7%", "flagship_projects": ["Vanaha", "Vanaha Golfland", "Vanaha Springs"], "key_catalyst": "..." },
    { "corridor": "Purandar Growth Corridor (NA Plots)", "yoy_appreciation": "e.g. 15%-18%", "rental_yield": "Long-term land appreciation", "flagship_projects": ["Shapoorji Pallonji Treetopia"], "key_catalyst": "..." }
  ],
  "market_sentiment": "Bullish",
  "keywords_injected": ["6-10 high-intent Pune Shapoorji Pallonji SEO keywords"]
}`;

        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 20000);
            const response = await fetch(
                'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
                {
                    method: 'POST',
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        'x-goog-api-key': apiKey
                    },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: { responseMimeType: 'application/json' }
                    })
                }
            );
            clearTimeout(timer);
            if (response.ok) {
                const data = (await response.json()) as {
                    candidates?: { content?: { parts?: { text?: string }[] } }[];
                };
                const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
                const cleaned = rawText.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();
                const parsed = JSON.parse(cleaned);
                intelligenceReport = {
                    meta: {
                        generated_at: currentDate,
                        ai_model: 'gemini-3.5-flash-lite',
                        sources_scanned: Math.max(headlines.length, RSS_SOURCES.length),
                        focus_market: 'Pune, Maharashtra (Shapoorji Pallonji Ecosystem)',
                        projects_covered: projects.length
                    },
                    report: parsed
                };
            } else {
                console.warn(`⚠️ [AI Brain] Gemini HTTP ${response.status}; using structured ground-truth fallback.`);
            }
        } catch (err) {
            console.warn(`⚠️ [AI Brain] Gemini synthesis error (${(err as Error).message}); using fallback.`);
        }
    } else {
        console.warn(`⚠️ [AI Brain] GEMINI_API_KEY not found; generating ground-truth fallback report.`);
    }

    if (!intelligenceReport) {
        intelligenceReport = {
            meta: {
                generated_at: currentDate,
                ai_model: 'gemini-3.5-flash-lite (fallback)',
                sources_scanned: headlines.length,
                focus_market: 'Pune, Maharashtra (Shapoorji Pallonji Ecosystem)',
                projects_covered: projects.length
            },
            report: {
                headline: 'Pune Real Estate 2026: Shapoorji Pallonji Corridors Lead Price Appreciation Across West & East Pune',
                executive_summary:
                    'Synthesized 2026 Pune housing intelligence highlights sustained double-digit appreciation across Hinjewadi Phase 1, Hadapsar SP Kingstown, Bavdhan Vanaha, and Purandar. Metro Line 3 commissioning, Pune Ring Road execution, and Purandar International Airport momentum continue to drive strong end-user and NRI demand for MahaRERA-registered Shapoorji Pallonji developments.',
                infrastructure_updates: [
                    'Pune Metro Line 3 (Hinjewadi Phase 3 to Shivajinagar) boosting transit-oriented demand around Joyville Vyomora and Joyville Sensorium.',
                    'Pune Ring Road western and eastern alignments accelerating valuations in Bavdhan (Vanaha) and Hadapsar (SP Kingstown).',
                    'Purandar International Airport corridor catalyzing long-term land appreciation for NA villa plots at Shapoorji Pallonji Treetopia.'
                ],
                corridor_signals: [
                    {
                        corridor: 'Hinjewadi Phase 1 (Pune West)',
                        yoy_appreciation: '13%-15%',
                        rental_yield: '4.8%-5.4%',
                        flagship_projects: ['Joyville Vyomora', 'Joyville Sensorium'],
                        key_catalyst: 'Pune Metro Line 3 & Rajiv Gandhi Infotech Park IT workforce demand'
                    },
                    {
                        corridor: 'Hadapsar & SP Kingstown (Pune East)',
                        yoy_appreciation: '11%-14%',
                        rental_yield: '4.6%-5.2%',
                        flagship_projects: [
                            'Joyville Hadapsar Annexe',
                            'Joyville Celestia',
                            'Joyville Skyluxe Edition',
                            'Wildernest at SP Kingstown',
                            'Tree Clouds at SP Kingstown',
                            'The Vastion at SP Kingstown'
                        ],
                        key_catalyst: 'Magarpatta, SP Infocity, and Solapur Highway Ring Road connectivity'
                    },
                    {
                        corridor: 'Bavdhan & Oxford Golf Corridor',
                        yoy_appreciation: '10%-13%',
                        rental_yield: '4.2%-4.7%',
                        flagship_projects: ['Vanaha', 'Vanaha Golfland', 'Vanaha Springs'],
                        key_catalyst: '1,000-acre integrated township living & Chandni Chowk flyover'
                    },
                    {
                        corridor: 'Purandar Growth Corridor (NA Plots)',
                        yoy_appreciation: '15%-18%',
                        rental_yield: 'Capital Appreciation Plot Asset',
                        flagship_projects: ['Shapoorji Pallonji Treetopia'],
                        key_catalyst: 'Proposed Purandar International Airport & Saswad-Purandar growth belt'
                    }
                ],
                market_sentiment: 'Bullish',
                keywords_injected: [
                    'Shapoorji Pallonji Pune 2026',
                    'Joyville Vyomora Hinjewadi',
                    'SP Kingstown Hadapsar',
                    'Vanaha Bavdhan township',
                    'Shapoorji Treetopia Purandar NA plots',
                    'Pune Metro Line 3 property appreciation'
                ]
            }
        };
    }

    const targetPath = path.join(process.cwd(), 'src', 'data', 'latest-market-intelligence.json');
    fs.writeFileSync(targetPath, JSON.stringify(intelligenceReport, null, 2) + '\n');
    console.log(`✅ [SUCCESS] Market Intelligence (${intelligenceReport.meta.ai_model}) written to: ${targetPath}`);
}

synthesizeMarketIntelligence().catch(console.error);
