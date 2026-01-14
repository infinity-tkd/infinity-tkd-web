export interface HeroData {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaLink: string;
    bgImage: string;
}

export interface ProgramData {
    title: string;
    description: string;
    time: string;
    price: string;
    features: string[];
}

export interface FeatureHighlight {
    title: string;
    description: string;
    image: string;
    link?: string;
}

export interface StudentHighlight {
    name: string;
    achievement: string;
    image: string;
    quote: string;
    fullStory?: string;
}

export interface CompetitionData {
    title: string;
    event: string;
    date: string;
    medals: { gold: number; silver: number; bronze: number };
    image: string;
}

export interface AwardData {
    title: string;
    organization: string;
    year: string;
    description: string;
    image: string;
}

export interface GalleryImage {
    id: number;
    src: string;
    category: 'Competition' | 'Training' | 'Events' | 'Community';
    caption: string;
}

export interface VideoData {
    id: number;
    title: string;
    thumbnail: string;
    url: string;
    duration: string;
    category: string;
}

export interface SocialVideo {
    id: number;
    platform: string;
    caption: string;
    views: string;
    link: string;
    thumbnail: string;
}

export interface Partner {
    id: number;
    name: string;
    logo: string;
    url?: string;
}

export interface BenefitItem {
    title: string;
    description: string;
    icon: string;
}

export interface Coach {
    name: string;
    title: string;
    bio: string;
    fullBio?: string;
    image: string;
    portfolioUrl?: string;
}

const ENGLISH_CONTENT = {
    home_hero: {
        title: "Infinity Taekwondo",
        subtitle: "Limitless Motion, Infinite Spirit.",
        ctaText: "Join the Family",
        ctaLink: "/program",
        bgImage: "/images/hero-cinematic.png"
    } as HeroData,

    benefits: [
        {
            title: "Physical & Digital Learning",
            description: "Experience the future of martial arts with our state-of-the-art Learning Management System (LMS) and Student Portal. Track progress, access tutorials, and train anywhere.",
            icon: "lms"
        },
        {
            title: "Elite Coaching Team",
            description: "Train under professional, full-experience coaches including National Champions and Sport Science experts who are dedicated to your personal growth.",
            icon: "coach"
        },
        {
            title: "Thriving Community",
            description: "Join a supportive environment that feels like family. We cultivate respect, discipline, and lifelong friendships inside and outside the dojang.",
            icon: "community"
        },
        {
            title: "Poomsae & Demo Focus",
            description: "Specialized pathways for technical Poomsae perfection and high-energy Demonstration performance, blending traditional art with modern flair.",
            icon: "kick"
        },
        {
            title: "Always Trending",
            description: "Stay ahead of the curve. We integrate the latest training trends and viral moves, ensuring your skills are always sharp, relevant, and impressive.",
            icon: "trend"
        }
    ] as BenefitItem[],

    social_videos: [
        { id: 1, platform: 'tiktok', thumbnail: '/images/hero-bg-placeholder.jpg', views: '2.4K', link: '#', caption: '540 Kick Challenge 🌪️' },
        { id: 2, platform: 'instagram', thumbnail: '/images/portfolio-1.jpg', views: '1.1K', link: '#', caption: 'Morning Grind 💪 #NoDayOff' },
        { id: 3, platform: 'tiktok', thumbnail: '/images/portfolio-2.jpg', views: '50K', link: '#', caption: 'Demonstration Team Highlights 🇰🇭' },
        { id: 4, platform: 'instagram', thumbnail: '/images/hero-cinematic.png', views: '12K', link: '#', caption: 'Grand Opening Recap ✨' }
    ] as SocialVideo[],

    about_highlight: {
        title: "The Art of Poomsae & Demonstration",
        description: "Founded in September 2025 at the Olympic Stadium, Phnom Penh. We specialize in the precision of Poomsae and the spectacular art of Demonstration, cultivating focus, discipline, and power.",
        image: "/images/about-highlight.jpg"
    } as FeatureHighlight,

    programs: [
        {
            title: "Weekend Morning Class",
            description: "Start your weekend with energy and focus. Perfect for all skill levels to build foundation and spirit.",
            price: "$25/mo",
            time: "Sat & Sun, 9:00 - 11:00 AM",
            features: ["Fundamental Techniques", "Poomsae Practice", "Community Spirit", "Fitness & Flexibility"]
        }
    ] as ProgramData[],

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
    ] as FeatureHighlight[],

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
    ] as FeatureHighlight[],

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
    ] as StudentHighlight[],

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
    ] as CompetitionData[],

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
    ] as AwardData[],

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
    ] as Coach[],

    gallery_images: [
        { id: 1, src: "/images/hero-bg-placeholder.jpg", category: "Competition", caption: "National Championship Finals" },
        { id: 2, src: "/images/portfolio-1.jpg", category: "Training", caption: "High Performance Squad" },
        { id: 3, src: "/images/portfolio-2.jpg", category: "Demonstration", caption: "Airborne Kick" },
        { id: 4, src: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&q=80&w=1000", category: "Training", caption: "Focus Mitt Work" },
        { id: 5, src: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80&w=1000", category: "Competition", caption: "Gold Medal Moment" },
        { id: 6, src: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000", category: "Events", caption: "Belt Promotion Ceremony" },
        { id: 7, src: "https://images.unsplash.com/photo-1583473848882-f9a5f38a531a?auto=format&fit=crop&q=80&w=1000", category: "Community", caption: "Charity Workshop" },
        { id: 8, src: "/images/hero-cinematic.png", category: "Demonstration", caption: "Team Synchronicity" }
    ] as GalleryImage[],

    videos: [
        { id: 1, title: "Infinity TKD - 2024 Highlights", thumbnail: "/images/hero-cinematic.png", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "3:45", category: "Highlight" },
        { id: 2, title: "Poomsae Training Drills", thumbnail: "/images/portfolio-2.jpg", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "5:20", category: "Training" },
        { id: 3, title: "Self Defense Seminar", thumbnail: "/images/portfolio-1.jpg", url: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "12:10", category: "Seminar" }
    ] as VideoData[],

    partners: [
        { id: 1, name: "GRAVZERO STUDIO", logo: "/images/partners/gravzero-studio.png", url: "#" },
        { id: 2, name: "GRAVZERO TKD", logo: "/images/partners/gravzero-tkd.png", url: "#" },
        { id: 3, name: "Kukkiwon Cambodia", logo: "/images/partners/kukkiwon.png", url: "#" },
        { id: 4, name: "Cambodia TKD Fed", logo: "/images/partners/cam-tkd-fed.png", url: "#" }
    ] as Partner[]
}

const KHMER_CONTENT = JSON.parse(JSON.stringify(ENGLISH_CONTENT));
// Localization Overrides for Khmer (Partial)
KHMER_CONTENT.home_hero.title = "អ៊ិនហ្វីនីធី តេក្វាន់ដូ";
KHMER_CONTENT.home_hero.subtitle = "ចលនាគ្មានដែនកំណត់ ស្មារតីអមតៈ";
KHMER_CONTENT.home_hero.ctaText = "ចូលរួមជាមួយគ្រួសារយើង";
KHMER_CONTENT.programs[0].title = "ថ្នាក់ចុងសប្តាហ៍";
KHMER_CONTENT.programs[0].description = "ចាបផ្តើមចុងសប្តាហ៍របស់អ្នកជាមួយថាមពលនិងការផ្តោតអារម្មណ៍។";
KHMER_CONTENT.programs[0].price = "$25/ខែ";
KHMER_CONTENT.about_highlight.title = "សិល្បៈនៃភូមសេនិងការបង្ហាញសមត្ថភាព";
KHMER_CONTENT.about_highlight.description = "បង្កើតឡើងនៅខែកញ្ញាឆ្នាំ ២០២៥ នៅពហុកីឡដ្ឋានជាតិអូឡាំពិក ភ្នំពេញ។ យើងមានឯកទេសលើភាពច្បាស់លាស់នៃភូមសេនិងសិល្បៈនៃការបង្ហាញសមត្ថភាព។";
KHMER_CONTENT.benefits[0].title = "ការរៀនតាមបែបឌីជីថល";
KHMER_CONTENT.benefits[0].description = "ទទួលបានបទពិសោធន៍នៃអនាគតនៃក្បាច់គុនជាមួយប្រព័ន្ធគ្រប់គ្រងការសិក្សា (LMS) របស់យើង។";
KHMER_CONTENT.benefits[1].title = "ក្រុមគ្រូបង្វឹកឆ្នើម";
KHMER_CONTENT.benefits[1].description = "បង្វឹកដោយគ្រូដែលមានបទពិសោធន៍ពេញលេញ រួមទាំងជើងឯកជាតិ។";

const CHINESE_CONTENT = JSON.parse(JSON.stringify(ENGLISH_CONTENT));
// Localization Overrides for Chinese (Partial)
CHINESE_CONTENT.home_hero.title = "无限跆拳道";
CHINESE_CONTENT.home_hero.subtitle = "无限运动，无限精神";
CHINESE_CONTENT.home_hero.ctaText = "加入我们的家庭";
CHINESE_CONTENT.programs[0].title = "周末早班";
CHINESE_CONTENT.programs[0].description = "以活力和专注开始您的周末。适合所有技能水平。";
CHINESE_CONTENT.programs[0].price = "$25/月";
CHINESE_CONTENT.about_highlight.title = "品势与表演艺术";
CHINESE_CONTENT.about_highlight.description = "2025年9月成立于金边奥林匹克体育场。我们专注于品势的精确度和表演艺术。";
CHINESE_CONTENT.benefits[0].title = "物理与数字学习";
CHINESE_CONTENT.benefits[0].description = "通过我们要最先进的学习管理系统 (LMS) 体验武术的未来。";
CHINESE_CONTENT.benefits[1].title = "精英教练团队";
CHINESE_CONTENT.benefits[1].description = "由包括国家冠军在内的专业教练进行培训。";

export const INITIAL_CONTENT = {
    en: ENGLISH_CONTENT,
    kh: KHMER_CONTENT,
    zh: CHINESE_CONTENT
};
