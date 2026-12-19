/* eslint-disable @typescript-eslint/no-explicit-any */
import fs from 'fs';
import path from 'path';
import { SEO_ROUTES } from '../src/data/seo-routes';
import { getSemanticContentForSlug } from '../src/data/semantic-content';

const DEV_TO_API_URL = 'https://dev.to/api/articles';
const DEV_TO_API_KEY = process.env.DEV_TO_API_KEY || 'demo_key';
const SITE_URL = 'https://joyville-homes.com';

function loadGeminiKey(): string | undefined {
    if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
    const envPath = path.join(process.cwd(), '.env.local');
    if (fs.existsSync(envPath)) {
        const match = fs.readFileSync(envPath, 'utf-8').match(/^GEMINI_API_KEY=(.+)$/m);
        if (match) return match[1].trim().replace(/^["']|["']$/g, '');
    }
    return undefined;
}

async function generateSeoArticle(route: any, blocks: any[]): Promise<string> {
    console.log(`🤖 AI Engine synthesizing article for topic: ${route.title}`);
    const apiKey = loadGeminiKey();
    const canonicalLink = `${SITE_URL}/properties/${route.slug}`;

    if (apiKey) {
        const contextText = blocks
            .map((b: any) => `${b.title}: ${(b.content || []).join(' ')}`)
            .join('\n')
            .slice(0, 3500);

        const prompt = `Write an authoritative 2026 Pune real estate article for Dev.to about "${route.title}" (Shapoorji Pallonji / Joyville Homes Pune ecosystem).
Target keywords: ${(route.keywords || []).join(', ')}
Reference facts:
${contextText}

Requirements:
- Start with YAML frontmatter:
---
title: "The 2026 Pune Real Estate Guide: ${route.title.replace(/"/g, '')}"
published: true
canonical_url: "${canonicalLink}"
tags: ["realestate", "pune", "investment", "architecture"]
---
- Follow with 3-4 concise ## sections with concrete Pune infrastructure, MahaRERA transparency, and ROI takeaways.
- Include a contextual markdown link to [${route.title}](${canonicalLink}).
- Output ONLY the frontmatter and markdown.`;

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
                        'x-goog-api-key': apiKey
                    },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }]
                    })
                }
            );
            clearTimeout(timer);
            if (res.ok) {
                const data: any = await res.json();
                const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
                if (text) {
                    return text.replace(/^```(?:markdown)?\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();
                }
            }
        } catch (err: any) {
            console.warn(`⚠️ Gemini syndication synthesis fallback (${err.message})`);
        }
    }

    let markdownBody = `---
title: "The 2026 Real Estate Master Guide: ${route.title.replace(/"/g, '')}"
published: false
canonical_url: "${canonicalLink}"
tags: ["realestate", "pune", "investment", "architecture"]
---

# The 2026 Real Estate Master Guide: ${route.title}

As Pune undergoes a massive infrastructure overhaul, the real estate landscape is shifting at an unprecedented pace. This briefing covers the economic and architectural drivers transforming the micro-market.

`;

    blocks.forEach((block: any) => {
        markdownBody += `## ${block.title}\n\n`;
        block.content.forEach((paragraph: string) => {
            markdownBody += `${paragraph}\n\n`;
        });
    });

    markdownBody += `## The Ultimate Investment Decision\n\n`;
    markdownBody += `For a comprehensive list of properties matching these criteria, including highly vetted structural data and pricing algorithms, view the complete **[${route.title} Market Report](${canonicalLink})**.\n\n`;
    markdownBody += `*Synthesized by the Joyville Homes Pune Analytics Engine.*`;

    return markdownBody;
}

async function syndicateToDevTo(markdown: string) {
    if (DEV_TO_API_KEY === 'demo_key') {
        console.log(`⚠️ DEV_TO_API_KEY not found in environment. Running in DRY-RUN mode.`);
        console.log(`[DRY RUN] Article generated successfully. Length: ${markdown.length} characters.`);
        return;
    }

    try {
        console.log(`📡 Syndicating article to Dev.to API (Domain Authority: 94)...`);
        const titleLine = markdown.split('\n').find(l => l.startsWith('title:')) || 'title: Joyville Homes Pune';
        const parsedTitle = titleLine.replace(/^title:\s*/, '').replace(/"/g, '').trim();

        const response = await fetch(DEV_TO_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-key': DEV_TO_API_KEY
            },
            body: JSON.stringify({
                article: {
                    title: parsedTitle,
                    body_markdown: markdown,
                    published: true
                }
            })
        });

        if (response.ok) {
            const data: any = await response.json();
            console.log(`✅ [SUCCESS] Article syndicated! High-DA Backlink established at: ${data.url}`);
        } else {
            console.log(`❌ [ERROR] Dev.to API Rejected payload. Status: ${response.status}`);
        }
    } catch (error: any) {
        console.log(`❌ [FATAL ERROR] API connection failed: ${error.message}`);
    }
}

async function executeSyndicator() {
    console.log(`====================================================`);
    console.log(`🧠 STARTING AI AUTONOMOUS CONTENT SYNDICATOR 🧠`);
    console.log(`====================================================`);

    const randomRoute = SEO_ROUTES[Math.floor(Math.random() * SEO_ROUTES.length)];
    const blocks = getSemanticContentForSlug(randomRoute.slug);

    const articleMarkdown = await generateSeoArticle(randomRoute, blocks);
    await syndicateToDevTo(articleMarkdown);

    console.log(`\n🎉 AI Content Syndication sweep complete.`);
}

executeSyndicator().catch(console.error);
