/**
 * useCms Composable
 * Handles fetching data from Google Sheets API (or local mock when developing)
 */

interface HeroData {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaLink: string;
    bgImage: string;
}

interface ProgramData {
    title: string;
    description: string;
    time: string;
    price: string;
    features: string[];
}

interface FeatureHighlight {
    title: string;
    description: string;
    image: string;
    link?: string;
}

interface StudentHighlight {
    name: string;
    achievement: string;
    image: string;
    quote: string;
}


interface CompetitionData {
    title: string;
    event: string;
    date: string;
    medals: { gold: number; silver: number; bronze: number };
    image: string;
}

interface AwardData {
    title: string;
    organization: string;
    year: string;
    description: string;
    image: string;
}

interface GalleryImage {
    id: number;
    src: string;
    category: 'Competition' | 'Training' | 'Events' | 'Community';
    caption: string;
}

interface VideoData {
    id: number;
    title: string;
    thumbnail: string;
    url: string;
    duration: string;
    category: string;
}

interface SocialVideo {
    id: number;
    platform: 'instagram' | 'tiktok';
    thumbnail: string;
    views: string;
    link: string;
    caption: string;
}

// Mock Data Store
const MOCK_DATA = {
    home_hero: {
        title: "Infinity Taekwondo",
        subtitle: "Limitless Motion, Infinite Spirit.",
        ctaText: "Join the Family",
        ctaLink: "/program",
        bgImage: "/images/hero-cinematic.png"
    },
    social_videos: [
        { id: 1, platform: 'tiktok', thumbnail: '/images/hero-bg-placeholder.jpg', views: '2.4K', link: '#', caption: '540 Kick Challenge 🌪️' },
        { id: 2, platform: 'instagram', thumbnail: '/images/portfolio-1.jpg', views: '1.1K', link: '#', caption: 'Morning Grind 💪 #NoDayOff' },
        { id: 3, platform: 'tiktok', thumbnail: '/images/portfolio-2.jpg', views: '50K', link: '#', caption: 'Demonstration Team Highlights 🇰🇭' },
        { id: 4, platform: 'instagram', thumbnail: '/images/hero-cinematic.png', views: '12K', link: '#', caption: 'Grand Opening Recap ✨' }
    ],
    about_highlight: {
        title: "The Art of Poomsae & Demonstration",
        description: "Founded in September 2025 at the Olympic Stadium, Phnom Penh. We specialize in the precision of Poomsae and the spectacular art of Demonstration, cultivating focus, discipline, and power.",
        image: "/images/about-highlight.jpg"
    },
    programs: [
        {
            title: "Weekend Morning Class",
            description: "Start your weekend with energy and focus. Perfect for all skill levels to build foundation and spirit.",
            price: "$25/mo",
            time: "Sat & Sun, 9:00 - 11:00 AM",
            features: ["Fundamental Techniques", "Poomsae Practice", "Community Spirit", "Fitness & Flexibility"]
        }
    ],
    portfolio_highlights: [
        {
            title: "Championship Demo",
            description: "National Team Highlight",
            image: "/images/portfolio-1.jpg",
            link: "/portfolio"
        },
        {
            title: "Cinematic Motion",
            description: "Art of Movement",
            image: "/images/portfolio-2.jpg",
            link: "/portfolio"
        },
        {
            title: "Focus & Discipline",
            description: "Mind over Matter",
            image: "/images/hero-bg-placeholder.jpg",
            link: "/portfolio"
        },
        {
            title: "Future Leaders",
            description: "Next Generation",
            image: "/images/hero-bg-placeholder.jpg",
            link: "/portfolio"
        }
    ],
    media_highlights: [
        {
            title: "Training Motivation",
            description: "Go behind the scenes of our morning sessions.",
            image: "/images/media-1.jpg"
        },
        {
            title: "Technique Spotlight",
            description: "Breaking down the perfect roundhouse kick.",
            image: "/images/media-2.jpg"
        }
    ],
    outstanding_students: [
        {
            name: "Hak Lymeng",
            achievement: "National Gold Medalist",
            image: "/images/student-1.jpg",
            quote: "Infinity TKD taught me that the only limit is the one I set for myself.",
            fullStory: "Lymeng started as a shy beginner. Through 3 years of rigorous training, he not only achieved his Black Belt but went on to win Gold at the National Youth Championship 2024. He now leads the junior demo team."
        },
        {
            name: "Oeng Chamroeunreasey",
            achievement: "Poomsae Grand Champion",
            image: "/images/student-2.jpg",
            quote: "Precision, patience, and power. That is the Infinity way.",
            fullStory: "Reasey's dedication to the art of Poomsae is unmatched. She spends hours perfecting every stance. Her hard work paid off when she was crowned Grand Champion at the Regional Open, achieving the highest technical score of the tournament."
        },
        {
            name: "Neou Thidapin",
            achievement: "Most Improved Athlete",
            image: "/images/hero-bg-placeholder.jpg",
            quote: "I found my strength here. Not just physical, but mental.",
            fullStory: "Pin joined for fitness but found a family. Losing 15kg in his first year, he transformed his lifestyle. He is now a mentor to new students, embodying the spirit of perseverance."
        }
    ],
    competitions: [
        {
            title: "Korean Ambassador's Cup Taekwondo Competition 2025",
            event: "Demonstration",
            date: "12-Sep-2025",
            medals: { gold: 8, silver: 0, bronze: 0 },
            image: "/images/hero-bg-placeholder.jpg"
        },
        {
            title: "Kampong Chhnang Provincial Taekwondo Championship 2025",
            event: "Recognized Poomsae",
            date: "28-Nov-2025",
            medals: { gold: 1, silver: 1, bronze: 1 },
            image: "/images/hero-bg-placeholder.jpg"
        },
        {
            title: "University Games Demo",
            event: "Special Performance",
            date: "June 2024",
            medals: { gold: 1, silver: 0, bronze: 0 },
            image: "/images/hero-bg-placeholder.jpg"
        },
        {
            title: "Youth Poomsae League",
            event: "Season Opener",
            date: "Mar 2024",
            medals: { gold: 4, silver: 2, bronze: 0 },
            image: "/images/hero-bg-placeholder.jpg"
        },
        {
            title: "International Friendship Cup",
            event: "Invitational",
            date: "Nov 2023",
            medals: { gold: 2, silver: 2, bronze: 4 },
            image: "/images/hero-bg-placeholder.jpg"
        },
        {
            title: "Junior City Championship",
            event: "Qualifiers",
            date: "Sept 2023",
            medals: { gold: 6, silver: 1, bronze: 1 },
            image: "/images/hero-bg-placeholder.jpg"
        }
    ],
    awards: [
        {
            title: "Best New Dojang",
            organization: "Cambodia TKD Federation",
            year: "2024",
            description: "Awarded for exceptional facility quality and student growth.",
            image: "/images/hero-bg-placeholder.jpg"
        },
        {
            title: "Community Impact Award",
            organization: "Olympic Sports Committee",
            year: "2023",
            description: "Recognized for our free youth outreach programs in Phnom Penh.",
            image: "/images/hero-bg-placeholder.jpg"
        },
        {
            title: "Excellence in Coaching",
            organization: "Global Martial Arts Assoc.",
            year: "2024",
            description: "Given to Master Keo Moni for his dedication to athlete development.",
            image: "/images/hero-bg-placeholder.jpg"
        }
    ],
    coaches: [
        {
            name: "Keo Moni",
            title: "Head Coach & Founder",
            bio: "A visionary leader dedicated to preserving the traditional roots of Taekwondo while innovating for the modern athlete.",
            fullBio: "Master Keo Moni has dedicated over 20 years to the art of Taekwondo. As a former national champion and certified International Referee, his philosophy blends the strict discipline of traditional martial arts with modern sports science. He founded Infinity TKD to create a legacy of excellence in Phnom Penh.",
            portfolioUrl: "/portfolio",
            image: "/images/hero-bg-placeholder.jpg"
        },
        {
            name: "Chon Sovan",
            title: "Coach & Co-Founder",
            bio: "A driving force behind Infinity's vision, combining elite coaching with strategic leadership to build champions.",
            fullBio: "As Coach and Co-Founder, Chon Sovan is the architect of our academy's philosophy. With a deep background in competitive Taekwondo and a passion for mentorship, he leads our high-performance programs while shaping the future direction of Infinity TKD. His approach blends modern sports science with traditional values to forge not just athletes, but future leaders.",
            portfolioUrl: "/portfolio",
            image: "/images/coaches/sovan.jpg"
        },
        {
            name: "Saopich Rithyna",
            title: "Admin & Operations Manager",
            bio: "The organizational backbone of Infinity, ensuring a seamless and welcoming experience for every member.",
            fullBio: "Saopich Rithyna manages the heartbeat of Infinity TKD. From coordinating class schedules to managing member communications, she ensures that the academy operates with precision and care. Her dedication creates an environment where coaches can focus on teaching and families can simply enjoy the journey.",
            portfolioUrl: "/portfolio",
            image: "/images/coaches/rithyna.jpg"
        },
        {
            name: "Nuth Danita",
            title: "Assistant Coach",
            bio: "Dedicated to student growth, assisting in technical training and inspiring the next generation of martial artists.",
            fullBio: "Nuth Danita plays a crucial role on the dojang floor. Working closely with the head coaches, she provides personalized attention to students, helping them refine their techniques and build confidence. Her patience and enthusiasm make her a role model for beginners and intermediate students alike.",
            portfolioUrl: "/portfolio",
            image: "/images/coaches/danita.jpg"
        }
    ],
    gallery_images: [
        { id: 1, src: "/images/hero-bg-placeholder.jpg", category: "Competition", caption: "National Championship Finals" },
        { id: 2, src: "/images/portfolio-1.jpg", category: "Training", caption: "High Performance Squad" },
        { id: 3, src: "/images/portfolio-2.jpg", category: "Demonstration", caption: "Airborne Kick" },
        { id: 4, src: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&q=80&w=1000", category: "Training", caption: "Focus Mitt Work" },
        { id: 5, src: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80&w=1000", category: "Competition", caption: "Gold Medal Moment" },
        { id: 6, src: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000", category: "Events", caption: "Belt Promotion Ceremony" },
        { id: 7, src: "https://images.unsplash.com/photo-1583473848882-f9a5f38a531a?auto=format&fit=crop&q=80&w=1000", category: "Community", caption: "Charity Workshop" },
        { id: 8, src: "/images/hero-cinematic.png", category: "Demonstration", caption: "Team Synchronicity" }
    ],
    videos: [
        { id: 1, title: "Infinity TKD - 2024 Highlights", thumbnail: "/images/hero-cinematic.png", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "3:45", category: "Highlight" }, // Rick roll placeholder, will need real link or just placeholder
        { id: 2, title: "Poomsae Training Drills", thumbnail: "/images/portfolio-2.jpg", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "5:20", category: "Training" },
        { id: 3, title: "Self Defense Seminar", thumbnail: "/images/portfolio-1.jpg", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "12:10", category: "Seminar" }
    ]
};

// Module-level variable to track the pending promise (not shared via useState to avoid serialization errors)
let initializationPromise: Promise<void> | null = null;
let hasActivatedFetch = false; // Prevent infinite re-fetching

export const useCms = () => {
    // CMS Configuration
    const API_URL = "https://script.google.com/macros/s/AKfycbyuAW7IF4YuBF5Y3TLIyPBJ4fpGHFuEaY7A_yb92YNgA2sFX7PJiA_jT6wSWS4EeBw6/exec";

    // Global State: Initialize with MOCK_DATA immediately (Optimistic UI)
    const cmsData = useState<any>('cms-cache', () => MOCK_DATA);

    // Initializer: Fetch ALL data at once in background
    const initCms = async () => {
        // If we already have a promise pending, wait for it
        if (initializationPromise) return initializationPromise;

        // If we have already successfully fetched in this session, don't fetch again
        // (Unless we want polling, but for now fetch-once is safer)
        if (hasActivatedFetch) return;

        initializationPromise = (async () => {
            try {
                // Fetch with type='all' to get everything in one request
                console.log("Fetching CMS Data...");
                hasActivatedFetch = true; // Mark as started

                const response = await fetch(`${API_URL}?type=all`);
                if (!response.ok) throw new Error("Network response was not ok");
                const data = await response.json();

                // Merge/Overwrite with Live Data
                // We keep the structure consistent
                cmsData.value = {
                    ...cmsData.value,
                    // Map API keys to internal keys if necessary
                    outstanding_students: data.students || cmsData.value.outstanding_students,
                    coaches: data.coaches || cmsData.value.coaches,
                    competitions: data.competitions || cmsData.value.competitions,
                    gallery_images: data.gallery || cmsData.value.gallery_images,
                    videos: data.videos || cmsData.value.videos,
                    social_videos: data.socials || cmsData.value.social_videos
                };
                console.log("CMS Data Updated to Realtime");
            } catch (error) {
                console.warn("CMS Fetch Error: Keeping Mock Data.", error);
                // We could reset hasActivatedFetch here to retry later, 
                // but for safety let's leave it to prevent error loops.
            } finally {
                initializationPromise = null;
            }
        })();

        return initializationPromise;
    };

    // Auto-init on composable usage (Client-side only to avoid hydration mismatch if possible, 
    // but using onMounted is safer in components. Here we trigger it if accessed.)
    // We'll expose it so pages can call it, but also trigger it here ensuring it doesn't block.
    if (import.meta.client && !hasActivatedFetch) {
        initCms();
    }

    // --- Reactive Data Accessors (Computed) ---
    // These return the data INSTANTLY (Mock first, then updates to Real)

    const getHeroData = () => MOCK_DATA.home_hero;
    const getPrograms = () => MOCK_DATA.programs; // Static for now

    // Feature Highlights (Static)
    const getAboutHighlight = () => MOCK_DATA.about_highlight;
    const getPortfolioHighlights = () => MOCK_DATA.portfolio_highlights;
    const getMediaHighlights = () => MOCK_DATA.media_highlights;

    // Dynamic Lists (Reactive)
    const outstandingStudents = computed((): StudentHighlight[] => {
        const raw = cmsData.value.outstanding_students || [];
        return raw.map((item: any) => ({
            name: item.name || "",
            achievement: item.achievement || "",
            quote: item.quote || "",
            // Handle various casing possibilities
            image: item.imageURL || item.imageUrl || item.ImageURL || "/images/hero-bg-placeholder.jpg",
            fullStory: item.fullStory || ""
        }));
    });

    const coaches = computed(() => {
        const raw = cmsData.value.coaches || [];
        return raw.map((item: any) => ({
            name: item.name,
            title: item.title,
            // Handle "Bio (Short)" becoming "bio(Short)"
            bio: item["bio(Short)"] || item.bio || "",
            fullBio: item.fullBio,
            image: item.imageURL || item.imageUrl || item.ImageURL || "/images/hero-bg-placeholder.jpg",
            portfolioUrl: "/portfolio"
        }));
    });

    // Date Formatter: DD-MMM-YYYY
    const formatDate = (dateString: string | number | Date): string => {
        if (!dateString) return "";
        try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return String(dateString); // Fallback if invalid

            const day = date.getDate().toString().padStart(2, '0');
            const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
            const year = date.getFullYear();

            return `${day}-${month}-${year}`;
        } catch (e) {
            return String(dateString);
        }
    };

    const competitions = computed((): CompetitionData[] => {
        const raw = cmsData.value.competitions || [];
        return raw.map((item: any) => ({
            title: item.title,
            event: item.event,
            date: formatDate(item.date),
            image: item.imageURL || item.imageUrl || item.ImageURL || "/images/hero-bg-placeholder.jpg",
            medals: {
                gold: Number(item.gold) || 0,
                silver: Number(item.silver) || 0,
                bronze: Number(item.bronze) || 0
            }
        }));
    });

    const galleryImages = computed((): GalleryImage[] => {
        const raw = cmsData.value.gallery_images || [];
        return raw.map((item: any, index: number) => ({
            id: index + 1,
            src: item.imageURL || item.imageUrl || item.ImageURL || (item.src ? item.src : ""),
            category: item.category || "Events",
            caption: item.caption || ""
        }));
    });

    const videos = computed((): VideoData[] => {
        const raw = cmsData.value.videos || [];
        return raw.map((item: any, index: number) => ({
            id: index + 1,
            title: item.title || "",
            category: item.category || "General",
            duration: item.duration || "",
            url: item.youtubeVideoUrl || item.youtubeURL || item.videoURL || (item.url ? item.url : ""),
            thumbnail: item.thumbnailURL || item.thumbnailUrl || (item.thumbnail ? item.thumbnail : "/images/hero-bg-placeholder.jpg")
        }));
    });

    const socialVideos = computed((): SocialVideo[] => {
        const raw = cmsData.value.social_videos || [];
        return raw.map((item: any, index: number) => ({
            id: index + 1,
            platform: item.platform || 'instagram',
            caption: item.caption || "",
            views: item.displayBadge || item.views || "",
            link: item.link || "#",
            thumbnail: item.thumbnailURL || item.thumbnailUrl || (item.thumbnail ? item.thumbnail : "/images/hero-bg-placeholder.jpg")
        }));
    });

    const getAwards = () => MOCK_DATA.awards; // Static for now

    return {
        // Methods (if needed to manually trigger)
        initCms,

        // Static Data (Direct Return)
        getHeroData,
        getPrograms,
        getAboutHighlight,
        getPortfolioHighlights,
        getMediaHighlights,
        getAwards,

        // Dynamic Reactive State (Ref)
        // We expose these directly so components can use `coaches.value`
        // which will start as MOCK_DATA and automatically update to API data.
        outstandingStudents,
        coaches,
        competitions,
        galleryImages,
        videos,
        socialVideos
    };
};
