import { projects } from './projects';

export interface ExpandedSeoRoute {
    slug: string;
    title: string;
    description: string;
    h1: string;
    keywords: string[];
    filters: {
        locationMatch: string;
        typeMatch: string;
        projectMatch: string;
    };
}

/**
 * Generates 10 dedicated high-intent SEO URLs for every Shapoorji Pallonji Pune project (120 URLs):
 * 1. Floor Plans & Carpet Area
 * 2. MahaRERA & Possession Status
 * 3. Amenities & Specifications
 * 4. Reviews & Location Connectivity
 * 5. Cost Sheet & Payment Plan
 * 6. Sample Flat Photos & Gallery
 * 7. E-Brochure Download & Highlights
 * 8. 2026 Construction Update
 * 9. Rental Yield & Investment ROI
 * 10. NRI Home Loan & Booking Guide
 */
export const PROJECT_SEO_EXPANSION_ROUTES: ExpandedSeoRoute[] = projects.flatMap((p) => {
    const reraPrimary = Array.isArray(p.reraNumber) ? p.reraNumber[0] : p.reraNumber;
    const shortLoc = p.location.split(',')[0].trim();
    const projectMatch = p.slug.replace(/-pune$|-hinjewadi$|-hadapsar$/, '');

    return [
        {
            slug: `${p.slug}-floor-plans-carpet-area`,
            title: `${p.title} Floor Plans & Carpet Area | ${shortLoc} 2026`,
            description: `Explore verified ${p.title} floor plans, carpet area dimensions (${p.type}), and ${p.price} configurations in ${shortLoc}. MahaRERA: ${reraPrimary}.`,
            h1: `${p.title} Floor Plans, Carpet Area & Unit Layouts`,
            keywords: [
                `${p.title} floor plans`,
                `${p.title} carpet area`,
                `${p.title} ${p.type}`,
                `${p.title} layout ${shortLoc}`,
                `Shapoorji Pallonji ${p.title} dimensions`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-maharera-possession-status`,
            title: `${p.title} MahaRERA ${reraPrimary} & Possession Date 2026`,
            description: `Check official MahaRERA registration (${reraPrimary}), construction progress (${p.status}), and handover timeline for ${p.title} in ${p.location}.`,
            h1: `${p.title} MahaRERA Registration & Possession Status`,
            keywords: [
                `${p.title} MahaRERA`,
                `${p.title} ${reraPrimary}`,
                `${p.title} possession date`,
                `${p.title} construction status 2026`,
                `${p.title} RERA certificate`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-amenities-specifications`,
            title: `${p.title} Amenities, Clubhouse & Specifications | ${shortLoc}`,
            description: `Discover ${p.title} clubhouse amenities, Aluform/Mivan construction specifications, and EDGE green features in ${p.location}. Priced ${p.price}.`,
            h1: `${p.title} Lifestyle Amenities & Construction Specifications`,
            keywords: [
                `${p.title} amenities`,
                `${p.title} specifications`,
                `${p.title} clubhouse`,
                `${p.title} brochure features`,
                `Shapoorji Pallonji ${shortLoc} amenities`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-reviews-location-connectivity`,
            title: `${p.title} Reviews, Location Map & Connectivity | ${shortLoc}`,
            description: `Read verified buyer reviews, rental yield analysis, and IT park / Metro connectivity for ${p.title} (${p.location}). Starting ${p.price}.`,
            h1: `${p.title} Reviews, Location Map & Connectivity Guide`,
            keywords: [
                `${p.title} reviews`,
                `${p.title} location map`,
                `${p.title} connectivity`,
                `${p.title} rental yield ROI`,
                `is ${p.title} good investment`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-cost-sheet-payment-plan`,
            title: `${p.title} Cost Sheet, Stamp Duty & Payment Plan 2026`,
            description: `Download ${p.title} all-inclusive cost sheet, CLP payment plan, GST, and Maharashtra stamp duty breakdown in ${shortLoc}. Starting ${p.price}.`,
            h1: `${p.title} Cost Sheet & Construction-Linked Payment Plan`,
            keywords: [
                `${p.title} cost sheet`,
                `${p.title} payment plan`,
                `${p.title} all inclusive price`,
                `${p.title} booking amount`,
                `Shapoorji Pallonji ${p.title} price`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-sample-flat-photos-gallery`,
            title: `${p.title} Sample Flat Photos, Tower Views & Gallery`,
            description: `View high-resolution sample flat interiors, landscaped podiums, and clubhouse gallery for ${p.title} in ${p.location}. Book a private tour.`,
            h1: `${p.title} Sample Flat Photos & Project Gallery`,
            keywords: [
                `${p.title} sample flat photos`,
                `${p.title} gallery`,
                `${p.title} interior photos`,
                `${p.title} show flat ${shortLoc}`,
                `Shapoorji Pallonji ${p.title} images`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-brochure-download-highlights`,
            title: `${p.title} Brochure PDF & Project Highlights 2026`,
            description: `Access official ${p.title} brochure PDF with master layout, tower plans, carpet areas, and MahaRERA ${reraPrimary} highlights.`,
            h1: `${p.title} Official Brochure & Key Highlights`,
            keywords: [
                `${p.title} brochure pdf`,
                `${p.title} brochure download`,
                `${p.title} highlights`,
                `${p.title} master plan`,
                `Shapoorji Pallonji ${p.title} details`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-construction-update-2026`,
            title: `${p.title} Construction Update 2026 & Tower Progress`,
            description: `Latest 2026 construction update for ${p.title} (${p.status}) in ${p.location}. Track slab progress, finishing milestones, and handover schedule.`,
            h1: `${p.title} 2026 Construction Status & Milestone Tracker`,
            keywords: [
                `${p.title} construction update 2026`,
                `${p.title} construction status`,
                `${p.title} site progress`,
                `${p.title} handover date`,
                `Shapoorji Pallonji ${p.title} latest news`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-rental-yield-investment-roi`,
            title: `${p.title} Rental Yield, Resale Value & 2026 ROI`,
            description: `Evaluate ${p.title} rental income potential, IT corridor appreciation, and 5-year capital ROI in ${shortLoc}, Pune.`,
            h1: `${p.title} Rental Yield & Capital Appreciation Analysis`,
            keywords: [
                `${p.title} rental yield`,
                `${p.title} investment ROI`,
                `${p.title} resale value`,
                `${p.title} expected rent ${shortLoc}`,
                `Shapoorji Pallonji Pune ROI`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        },
        {
            slug: `${p.slug}-nri-home-loan-booking-guide`,
            title: `${p.title} NRI Booking, FEMA & Home Loan Guide 2026`,
            description: `Complete NRI & OCI buyer guide for ${p.title} (${p.location}). Pre-approved SBI/HDFC/ICICI loans, NRE/NRO payment rules, and digital booking.`,
            h1: `${p.title} NRI Booking, FEMA & Bank Loan Guide`,
            keywords: [
                `${p.title} NRI booking`,
                `${p.title} home loan banks`,
                `${p.title} SBI HDFC approved`,
                `NRI buy flat in ${shortLoc}`,
                `Shapoorji Pallonji NRI Pune`
            ],
            filters: { locationMatch: '', typeMatch: '', projectMatch }
        }
    ];
});
