/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const PUNE_ECOSYSTEM_CLUSTERS = [
    {
        slug: "joyville-vyomora-vs-sensorium-hinjewadi-phase-1-2026",
        topic: "Joyville Vyomora vs Joyville Sensorium Hinjewadi Phase 1: Floor Plans, Pricing & Metro Line 3 ROI 2026",
        topicID: ["hinjewadi-it-hub", "pune-rental-market"],
        category: "Project Comparison",
        links: [
            "https://joyville-homes.com/projects/joyville-vyomora-hinjewadi",
            "https://joyville-homes.com/projects/joyville-sensorium-hinjewadi",
            "https://joyville-homes.com/locality/hinjewadi"
        ]
    },
    {
        slug: "sp-kingstown-hadapsar-wildernest-tree-clouds-vastion-guide-2026",
        topic: "SP Kingstown Hadapsar Complete Guide: Wildernest, Tree Clouds, The Vastion & Joyville Hadapsar Annexe 2026",
        topicID: ["pune-townships", "pune-rental-market"],
        category: "Township Intelligence",
        links: [
            "https://joyville-homes.com/projects/wildernest-sp-kingstown-pune",
            "https://joyville-homes.com/projects/tree-clouds-sp-kingstown-pune",
            "https://joyville-homes.com/projects/the-vastion-sp-kingstown-pune",
            "https://joyville-homes.com/projects/joyville-hadapsar-annexe-pune",
            "https://joyville-homes.com/locality/hadapsar"
        ]
    },
    {
        slug: "vanaha-bavdhan-golfland-springs-1000-acre-township-2026",
        topic: "Vanaha Bavdhan 1000-Acre Township: Vanaha Golfland vs Vanaha Springs Price & Ring Road ROI 2026",
        topicID: ["pune-townships", "pune-rental-market"],
        category: "West Pune Luxury",
        links: [
            "https://joyville-homes.com/projects/vanaha-pune",
            "https://joyville-homes.com/projects/vanaha-golfland-pune",
            "https://joyville-homes.com/projects/vanaha-springs-pune",
            "https://joyville-homes.com/locality/bavdhan"
        ]
    },
    {
        slug: "shapoorji-treetopia-purandar-na-plots-airport-corridor-2026",
        topic: "Shapoorji Pallonji Treetopia Purandar NA Villa Plots: Airport Corridor Appreciation & 7/12 Checklist 2026",
        topicID: ["pune-townships", "nri-investment"],
        category: "Plotted Developments",
        links: [
            "https://joyville-homes.com/projects/shapoorji-treetopia-pune",
            "https://joyville-homes.com/pune-real-estate-market"
        ]
    },
    {
        slug: "joyville-hadapsar-annexe-celestia-skyluxe-east-pune-2026",
        topic: "Joyville Hadapsar Annexe, Celestia & Skyluxe Edition: Ready OC vs New Launch ROI in East Pune 2026",
        topicID: ["pune-townships", "pune-rental-market"],
        category: "East Pune Micro-Market",
        links: [
            "https://joyville-homes.com/projects/joyville-hadapsar-annexe-pune",
            "https://joyville-homes.com/projects/joyville-celestia-hadapsar",
            "https://joyville-homes.com/projects/joyville-skyluxe-hadapsar"
        ]
    },
    {
        slug: "nri-guide-shapoorji-pallonji-pune-fema-roi-2026",
        topic: "NRI Guide 2026: Buying Shapoorji Pallonji Homes in Pune Under RBI FEMA & Repatriation Rules",
        topicID: ["nri-investment", "pune-rental-market"],
        category: "NRI Advisory",
        links: [
            "https://joyville-homes.com/insights/nri/fema-check",
            "https://joyville-homes.com/projects/joyville-vyomora-hinjewadi",
            "https://joyville-homes.com/projects/the-vastion-sp-kingstown-pune"
        ]
    },
    {
        slug: "tree-clouds-sp-kingstown-hadapsar-pune-review-2026",
        topic: "Tree Clouds at SP Kingstown Hadapsar Pune: Floor Plans, ₹1.53 Cr Pricing & Biophilic Living 2026",
        topicID: ["pune-townships", "pune-rental-market"],
        category: "Project Deep-Dive",
        links: [
            "https://joyville-homes.com/projects/tree-clouds-sp-kingstown-pune",
            "https://joyville-homes.com/projects/wildernest-sp-kingstown-pune",
            "https://joyville-homes.com/locality/hadapsar"
        ]
    },
    {
        slug: "the-vastion-sp-kingstown-hadapsar-luxury-villas-2026",
        topic: "The Vastion at SP Kingstown Hadapsar: 4 & 5 BHK Estate Villas & Villaments from ₹4.70 Cr Review 2026",
        topicID: ["pune-townships", "nri-investment"],
        category: "Ultra-Luxury Villas",
        links: [
            "https://joyville-homes.com/projects/the-vastion-sp-kingstown-pune",
            "https://joyville-homes.com/projects/tree-clouds-sp-kingstown-pune",
            "https://joyville-homes.com/locality/hadapsar"
        ]
    },
    {
        slug: "joyville-skyluxe-edition-hadapsar-3-bhk-luxury-2026",
        topic: "Joyville Skyluxe Edition Hadapsar Pune: 3 BHK Ultra-Luxury Residences & Penthouse Guide 2026",
        topicID: ["pune-townships", "pune-rental-market"],
        category: "East Pune Luxury",
        links: [
            "https://joyville-homes.com/projects/joyville-skyluxe-hadapsar",
            "https://joyville-homes.com/projects/joyville-celestia-hadapsar",
            "https://joyville-homes.com/locality/shewalewadi"
        ]
    },
    {
        slug: "vanaha-springs-bavdhan-pune-hillside-homes-2026",
        topic: "Vanaha Springs Bavdhan Pune: 1, 2 & 3 BHK Hillside Homes Near Oxford Golf Resort 2026",
        topicID: ["pune-townships", "pune-rental-market"],
        category: "West Pune Residences",
        links: [
            "https://joyville-homes.com/projects/vanaha-springs-pune",
            "https://joyville-homes.com/projects/vanaha-pune",
            "https://joyville-homes.com/locality/bavdhan"
        ]
    }
];

function loadGeminiKey() {
    if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
    const envPath = path.join(process.cwd(), '.env.local');
    if (fs.existsSync(envPath)) {
        const match = fs.readFileSync(envPath, 'utf-8').match(/^GEMINI_API_KEY=(.+)$/m);
        if (match) return match[1].trim().replace(/^["']|["']$/g, '');
    }
    return undefined;
}

async function generateOneBlog(cluster, apiKey, indexOffset = 0) {
    const blogDir = path.join(__dirname, '../src/content/blogs');
    fs.mkdirSync(blogDir, { recursive: true });
    const targetPath = path.join(blogDir, `${cluster.slug}.md`);

    console.log(`🚀 Generating Gemini SEO article: "${cluster.topic}"...`);
    const today = new Date().toISOString().slice(0, 10);
    const idNum = String(10 + indexOffset).padStart(3, '0');

    const prompt = `You are an elite Real Estate SEO Copywriter for Shapoorji Pallonji Real Estate & Joyville Homes Pune (joyville-homes.com).
Write a high-authority, Google-first-page SEO markdown article on: "${cluster.topic}".

REQUIREMENTS:
1. Start with exact YAML frontmatter:
---
id: "insights-gemini-${idNum}"
slug: "${cluster.slug}"
title: "<catchy 52-60 char SEO title>"
excerpt: "<140-155 char high-CTR meta description>"
date: "${today}"
author: "Shapoorji Pallonji Research Desk"
category: "${cluster.category}"
readTime: "5 Min Read"
image: "/images/desktop-poster.webp"
seoKeywords: [<6-10 exact-match Pune Shapoorji Pallonji keywords>]
topicID: ${JSON.stringify(cluster.topicID)}
---

2. Write 4-5 rich ## sections covering:
   - Exact 2026 pricing, configurations, carpet area, and MahaRERA transparency
   - Pune infrastructure catalysts (Metro Line 3, Pune Ring Road, Purandar Airport, IT Parks)
   - Rental yield & 5-year capital appreciation outlook
   - Direct internal markdown links to these exact URLs: ${cluster.links.join(', ')}
   - A concise ## Key Takeaways & Buyer Checklist section at the end.
3. Output ONLY the YAML frontmatter and Markdown body. Do not wrap in code fences.`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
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
                systemInstruction: {
                    parts: [{ text: "Output only valid YAML frontmatter followed by clean Markdown. Never wrap output in ```markdown fences." }]
                }
            })
        }
    );
    clearTimeout(timer);

    const data = await response.json();
    if (data.error) {
        throw new Error(`Gemini API Error (${cluster.slug}): ${data.error.message}`);
    }

    let content = (data.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
    content = content.replace(/^```(?:markdown|yaml)?\s*\n?/i, '').replace(/\n?```\s*$/i, '').trim();

    fs.writeFileSync(targetPath, content + '\n', 'utf-8');
    console.log(`✅ Saved: ${targetPath}`);
}

async function run() {
    const apiKey = loadGeminiKey();
    if (!apiKey) {
        console.error("CRITICAL ERROR: GEMINI_API_KEY is not set.");
        process.exit(1);
    }

    const args = process.argv.slice(2);
    if (args.includes('--all')) {
        const blogDir = path.join(__dirname, '../src/content/blogs');
        for (let i = 0; i < PUNE_ECOSYSTEM_CLUSTERS.length; i++) {
            const cluster = PUNE_ECOSYSTEM_CLUSTERS[i];
            const outPath = path.join(blogDir, `${cluster.slug}.md`);
            if (fs.existsSync(outPath) && !args.includes('--force')) {
                console.log(`⏭️ Skipping existing ${cluster.slug}.md`);
                continue;
            }
            await generateOneBlog(cluster, apiKey, i);
        }
        return;
    }

    const customTopic = args.join(' ').trim();
    if (customTopic) {
        const customSlug = customTopic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
        await generateOneBlog({
            slug: customSlug,
            topic: customTopic,
            topicID: ["pune-rental-market", "pune-townships"],
            category: "Market Trends",
            links: ["https://joyville-homes.com/projects", "https://joyville-homes.com/pune-real-estate-market"]
        }, apiKey, Date.now() % 900);
        return;
    }

    const weekIndex = Math.floor(Date.now() / (7 * 86400000)) % PUNE_ECOSYSTEM_CLUSTERS.length;
    await generateOneBlog(PUNE_ECOSYSTEM_CLUSTERS[weekIndex], apiKey, weekIndex);
}

run().catch((err) => {
    console.error("Failed to generate blog:", err);
    process.exit(1);
});
