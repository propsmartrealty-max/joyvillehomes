"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { projects } from "@/data/projects";

interface WebMCPTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContext {
  registerTool: (tool: WebMCPTool, options?: { signal?: AbortSignal }) => void;
}

declare global {
  interface Navigator {
    modelContext?: ModelContext;
  }
}

export default function WebMCPProvider() {
  const router = useRouter();

  useEffect(() => {
    if (
      typeof navigator === "undefined" ||
      !navigator.modelContext ||
      typeof navigator.modelContext.registerTool !== "function"
    ) {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    const modelContext = navigator.modelContext;

    const tools: WebMCPTool[] = [
      {
        name: "search_projects",
        description:
          "Search Shapoorji Pallonji & Joyville Pune residential projects by location (Hinjewadi, Hadapsar, Bavdhan, Purandar), configuration (1 BHK, 2 BHK, 3 BHK, 4 BHK, Duplex, Villa, Plots), or keyword.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Free-text search term (project name, locality, or amenity).",
            },
            location: {
              type: "string",
              description: "Pune micro-market filter, e.g. Hinjewadi, Hadapsar, Bavdhan, Purandar.",
            },
            configuration: {
              type: "string",
              description: "Unit typology filter, e.g. 1 BHK, 2 BHK, 3 BHK, 4 BHK, Duplex, Plots.",
            },
          },
          additionalProperties: false,
        },
        execute: async (args) => {
          const query = String(args.query || "").trim().toLowerCase();
          const location = String(args.location || "").trim().toLowerCase();
          const configuration = String(args.configuration || "").trim().toLowerCase();

          const matches = projects.filter((p) => {
            const haystack = `${p.title} ${p.location} ${p.type} ${p.description}`.toLowerCase();
            if (query && !haystack.includes(query)) return false;
            if (location && !p.location.toLowerCase().includes(location)) return false;
            if (configuration && !p.type.toLowerCase().includes(configuration)) return false;
            return true;
          });

          return {
            count: matches.length,
            projects: matches.map((p) => ({
              title: p.title,
              slug: p.slug,
              location: p.location,
              type: p.type,
              price: p.price,
              status: p.status,
              reraNumber: p.reraNumber,
              url: `https://joyville-homes.com/projects/${p.slug}`,
            })),
          };
        },
      },
      {
        name: "get_project_details",
        description:
          "Retrieve verified pricing, floor plans, carpet areas, MahaRERA registration, and specifications for a specific Joyville / Shapoorji Pallonji Pune project.",
        inputSchema: {
          type: "object",
          properties: {
            slug: {
              type: "string",
              description: "Project slug or partial project name (e.g. joyville-vyomora-hinjewadi or sensorium).",
            },
          },
          required: ["slug"],
          additionalProperties: false,
        },
        execute: async (args) => {
          const target = String(args.slug || "").trim().toLowerCase();
          const project = projects.find(
            (p) => p.slug.toLowerCase() === target || p.slug.toLowerCase().includes(target) || p.title.toLowerCase().includes(target)
          );

          if (!project) {
            return {
              found: false,
              error: `No project found matching '${target}'.`,
              availableSlugs: projects.map((p) => p.slug),
            };
          }

          return {
            found: true,
            title: project.title,
            slug: project.slug,
            location: project.location,
            price: project.price,
            type: project.type,
            status: project.status,
            reraNumber: project.reraNumber,
            description: project.description,
            floorPlans: project.floorPlans.map((fp) => ({
              type: fp.type,
              carpetArea: fp.carpetArea,
              price: fp.price,
            })),
            technicalSpecs: project.technicalSpecs || [],
            url: `https://joyville-homes.com/projects/${project.slug}`,
          };
        },
      },
      {
        name: "navigate_to_page",
        description:
          "Navigate the browser to a Joyville Homes Pune page such as /projects, a project detail page (/projects/<slug>), a locality hub (/locality/hinjewadi), /roi-calculator, or /insights/matchmaker.",
        inputSchema: {
          type: "object",
          properties: {
            path: {
              type: "string",
              description: "Relative site path starting with / (e.g. /projects/joyville-vyomora-hinjewadi).",
            },
          },
          required: ["path"],
          additionalProperties: false,
        },
        execute: async (args) => {
          const rawPath = String(args.path || "/").trim();
          const safePath = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
          router.push(safePath);
          return {
            navigated: true,
            path: safePath,
            url: `https://joyville-homes.com${safePath}`,
          };
        },
      },
      {
        name: "calculate_roi_estimate",
        description:
          "Calculate estimated annual rental yield, monthly rental income, and 5-year capital appreciation projection for Pune real estate micro-markets.",
        inputSchema: {
          type: "object",
          properties: {
            microMarket: {
              type: "string",
              enum: ["hinjewadi", "hadapsar", "bavdhan", "purandar"],
              description: "Target Pune micro-market.",
            },
            budgetLakhs: {
              type: "number",
              description: "Investment budget in INR Lakhs (e.g. 95 for ₹95 Lakhs).",
            },
          },
          required: ["microMarket", "budgetLakhs"],
          additionalProperties: false,
        },
        execute: async (args) => {
          const market = String(args.microMarket || "hinjewadi").toLowerCase();
          const budgetLakhs = Number(args.budgetLakhs) || 90;

          const benchmarks: Record<string, { yieldPct: number; appreciationPct: number; driver: string }> = {
            hinjewadi: { yieldPct: 5.1, appreciationPct: 12.0, driver: "Phase 1 IT Parks & Pune Metro Line 3" },
            hadapsar: { yieldPct: 4.1, appreciationPct: 9.0, driver: "Magarpatta City, SP Infocity & Solapur Highway" },
            bavdhan: { yieldPct: 3.9, appreciationPct: 13.18, driver: "1,000-Acre Vanaha Township & Chandani Chowk" },
            purandar: { yieldPct: 2.5, appreciationPct: 15.0, driver: "Proposed Purandar International Airport & Ring Road" },
          };

          const stats = benchmarks[market] || benchmarks.hinjewadi;
          const annualRentLakhs = Number(((budgetLakhs * stats.yieldPct) / 100).toFixed(2));
          const monthlyRentINR = Math.round((annualRentLakhs * 100000) / 12);
          const projectedValue5YrLakhs = Number(
            (budgetLakhs * Math.pow(1 + stats.appreciationPct / 100, 5)).toFixed(2)
          );

          return {
            microMarket: market,
            budgetLakhs,
            estimatedRentalYieldPct: stats.yieldPct,
            estimatedMonthlyRentINR: monthlyRentINR,
            estimatedAnnualAppreciationPct: stats.appreciationPct,
            projected5YearValueLakhs: projectedValue5YrLakhs,
            growthDriver: stats.driver,
          };
        },
      },
    ];

    try {
      for (const tool of tools) {
        modelContext.registerTool(tool, { signal });
      }
    } catch {
      // Ignore registration errors if browser implementation rejects duplicate/unsupported options
    }

    return () => {
      controller.abort();
    };
  }, [router]);

  return null;
}
