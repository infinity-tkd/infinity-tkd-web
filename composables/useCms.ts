import { useState, computed, onMounted } from '#imports'
import {
    INITIAL_CONTENT,
    type StudentHighlight,
    type Coach,
    type CompetitionData,
    type GalleryImage,
    type VideoData,
    type SocialVideo,
    type Partner
} from '~/data/content'

// Module-level variable to track the pending promise (not shared via useState to avoid serialization errors)
let initializationPromise: Promise<void> | null = null;
let hasActivatedFetch = false; // Prevent infinite re-fetching

export const useCms = () => {
    // CMS Configuration
    const API_URL = "https://script.google.com/macros/s/AKfycbyuAW7IF4YuBF5Y3TLIyPBJ4fpGHFuEaY7A_yb92YNgA2sFX7PJiA_jT6wSWS4EeBw6/exec";

    // Locale State (Default: 'en')
    const locale = useState<string>('locale-v1', () => 'en');
    const setLocale = (lang: string) => {
        console.log("Setting Locale to:", lang);
        locale.value = lang;
    };

    // Global State: Initialize with INITIAL_CONTENT immediately
    // CHANGED KEY to 'cms-data-v2' to invalidate old flat-structure cache
    const cmsData = useState<typeof INITIAL_CONTENT>('cms-data-v2', () => INITIAL_CONTENT);

    // Initializer: Fetch ALL data at once in background
    const initCms = async () => {
        if (initializationPromise) return initializationPromise;
        if (hasActivatedFetch) return;

        initializationPromise = (async () => {
            try {
                console.log("Fetching CMS Data...");
                hasActivatedFetch = true;

                const response = await fetch(`${API_URL}?type=all`);
                if (!response.ok) throw new Error("Network response was not ok");
                const data = await response.json();

                // Merge/Overwrite with Live Data (Currently updating EN slot as default)
                // In future, API should return { en: ..., kh: ..., zh: ... }
                cmsData.value.en = {
                    ...cmsData.value.en,
                    outstanding_students: data.students || cmsData.value.en.outstanding_students,
                    coaches: data.coaches || cmsData.value.en.coaches,
                    competitions: data.competitions || cmsData.value.en.competitions,
                    gallery_images: data.gallery || cmsData.value.en.gallery_images,
                    videos: data.videos || cmsData.value.en.videos,
                    social_videos: data.socials || cmsData.value.en.social_videos,
                    partners: data.partners || cmsData.value.en.partners
                };
                console.log("CMS Data Updated to Realtime (EN)");
            } catch (error) {
                console.warn("CMS Fetch Error: Keeping Local Data.", error);
            } finally {
                initializationPromise = null;
            }
        })();

        return initializationPromise;
    };

    // Auto-init on composable usage (Client-side only)
    if (import.meta.client && !hasActivatedFetch) {
        initCms();
    }

    // --- Reactive Data Accessors (Computed) ---
    // Helper to get current language content
    const content = computed(() => {
        // Fallback to 'en' if key missing
        return (cmsData.value as any)[locale.value] || cmsData.value.en;
    });

    // Static / Local Data Accessors
    // We return these as functions that return existing ComputedRef logic or values
    // But to ensure reactivity in components without manual computed() wrapping, 
    // it is cleaner if we expose computed properties OR functions that components wrap.
    // Given the codebase uses `const heroData = ref(getHeroData())`, that pattern is inherently non-reactive for single-value returns.
    // We will change these to return the *current value* but the components MUST use computed to track it.

    // Actually, let's keep them as functions but update components to use computed(() => getHeroData())
    // This is the least invasive change to the API contract, but requires component updates.
    const getHeroData = () => content.value.home_hero;
    const getPrograms = () => content.value.programs;
    const getAboutHighlight = () => content.value.about_highlight;
    const getPortfolioHighlights = () => content.value.portfolio_highlights;
    const getMediaHighlights = () => content.value.media_highlights;
    const getBenefits = () => content.value.benefits;
    const getAwards = () => content.value.awards;

    // Dynamic Lists (Reactive)
    const outstandingStudents = computed((): StudentHighlight[] => {
        const raw = content.value.outstanding_students || [];
        return raw.map((item: any) => ({
            name: item.name || "",
            achievement: item.achievement || "",
            quote: item.quote || "",
            image: item.imageURL || item.imageUrl || item.ImageURL || "/images/hero-bg-placeholder.jpg",
            fullStory: item.fullStory || ""
        }));
    });

    const coaches = computed((): Coach[] => {
        const raw = content.value.coaches || [];
        return raw.map((item: any) => ({
            name: item.name,
            title: item.title,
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
            if (isNaN(date.getTime())) return String(dateString);

            const day = date.getDate().toString().padStart(2, '0');
            const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
            const year = date.getFullYear();

            return `${day}-${month}-${year}`;
        } catch (e) {
            return String(dateString);
        }
    };

    const competitions = computed((): CompetitionData[] => {
        const raw = content.value.competitions || [];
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
        const raw = content.value.gallery_images || [];
        return raw.map((item: any, index: number) => ({
            id: index + 1,
            src: item.imageURL || item.imageUrl || item.ImageURL || (item.src ? item.src : ""),
            category: item.category || "Events",
            caption: item.caption || ""
        }));
    });

    const videos = computed((): VideoData[] => {
        const raw = content.value.videos || [];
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
        const raw = content.value.social_videos || [];
        return raw.map((item: any, index: number) => ({
            id: index + 1,
            platform: item.platform || 'instagram',
            caption: item.caption || "",
            views: item.displayBadge || item.views || "",
            link: item.link || "#",
            thumbnail: item.thumbnailURL || item.thumbnailUrl || (item.thumbnail ? item.thumbnail : "/images/hero-bg-placeholder.jpg")
        }));
    });

    const partners = computed((): Partner[] => {
        const raw = content.value.partners || [];
        return raw.map((item: any, index: number) => ({
            id: index + 1,
            name: item.name || "Partner",
            logo: item.logoURL || item.logoUrl || item.logo || "",
            url: item.url || "#"
        }));
    });

    return {
        // State
        locale,
        setLocale,

        // Methods
        initCms,

        // Static Data
        getHeroData,
        getPrograms,
        getAboutHighlight,
        getPortfolioHighlights,
        getMediaHighlights,
        getBenefits,
        getAwards,

        // Dynamic Reactive State
        outstandingStudents,
        coaches,
        competitions,
        galleryImages,
        videos,
        socialVideos,
        partners
    };
};
