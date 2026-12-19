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
 * Generates 4 dedicated high-intent SEO URLs for every Shapoorji Pallonji Pune project:
 * 1. Floor Plans & Carpet Area
 * 2. MahaRERA & Possession Status
 * 3. Amenities & Specifications
 * 4. Reviews & Location Connectivity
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
        }
    ];
});
