import { GoogleGenAI } from "@google/genai";
import type { HeaderData, HeroData, FAQItem, Service, AboutData, FooterData, ContactFormData, LocationItem } from '../types';

// --- MOCK ASSOCIATIVE AGENTS ---

const header_agent = (): HeaderData => ({
  logo: {
    imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMjAwIDQwIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ibG9nb0dyYWRpZW50IiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojYTg1NWY3O3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzYzNjZmMTtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxNiIgZmlsbD0idXJsKCNsb2dvR3JhZGllbnQpIi8+PHBhdGggZD0iTTIwIDQgQSAxNiAxNiAwIDAgMSAyMCAzNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NTsyNTU7MjU1OzAuMykiIHN0cm9rZS13aWR0aD0iMS41Ii8+PHBhdGggZD0iTTIwIDQgQSAxNiAxNiAwIDAgMCAyMCAzNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NTsyNTU7MjU1OzAuMykiIHN0cm9rZS13aWR0aD0iMS41IiB0cmFuc2Zvcm09InJvdGF0ZSg2MCAyMCAyMCkiLz48cGF0aCBkPSJNMjAgNCBBIDE2IDE2IDAgMCAxIDIwIDM2IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1OzI1NTsyNTU7MC4zKSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHRyYW5zZm9ybT0icm90YXRlKDEyMCAyMCAyMCkiLz48cGF0aCBkPSJNNCAyMCBIIDM2IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1OzI1NTsyNTU7MC4zKSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48dGV4dCB4PSI0NSIgeT0iMjciIGZvbnQtZmFtaWx5PSItYXBwbGUtc3lzdGVtLCBCbGlua01hY1N5c3RlbUZvbnQsICdTZWdvZSBVSScsIFJvYm90bywgSGVsdmV0aWNhLCBBcmlhbCwgc2Fucy1zZXJpZiwgJ0FwcGxlIENvbG9yIEVtb2ppJywgJ1NlZ29lIFVJIEVtb2ppJywgJ1NlZ29lIFVJIFN5bWJvbCcgIiBmb250LXNpemU9IjE4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0id2hpdGUiPkRpc2NvdmVyIFdvcmxkPC90ZXh0Pjwvc3ZnPg==',
    altText: 'Discover World Logo'
  },
  navItems: [
    { label: 'Home', href: '#hero', action: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'About', href: '#about', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
    {
      label: 'Services', href: '#services', action: () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }),
      dropdown: [
        { label: 'Web Development', href: '#services', action: () => document.getElementById('service-web-dev')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'ML Integration', href: '#services', action: () => document.getElementById('service-ml-integration')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'DevOps', href: '#services', action: () => document.getElementById('service-devops')?.scrollIntoView({ behavior: 'smooth' }) },
        { label: 'Consulting', href: '#services', action: () => document.getElementById('service-consulting')?.scrollIntoView({ behavior: 'smooth' }) },
      ],
    },
    {
        label: 'Destinations', href: '#locations', action: () => document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' }),
        dropdown: [
            { label: 'Hunza Valley', href: '#location-hunza', action: () => document.getElementById('location-hunza')?.scrollIntoView({ behavior: 'smooth' }) },
            { label: 'Skardu Valley', href: '#location-skardu', action: () => document.getElementById('location-skardu')?.scrollIntoView({ behavior: 'smooth' }) },
            { label: 'Naran & Kaghan', href: '#location-naran', action: () => document.getElementById('location-naran')?.scrollIntoView({ behavior: 'smooth' }) },
            { label: 'Neelum Valley', href: '#location-neelum', action: () => document.getElementById('location-neelum')?.scrollIntoView({ behavior: 'smooth' }) },
            { label: 'Fairy Meadows', href: '#location-fairy-meadows', action: () => document.getElementById('location-fairy-meadows')?.scrollIntoView({ behavior: 'smooth' }) },
            { label: 'Astore Valley', href: '#location-astore', action: () => document.getElementById('location-astore')?.scrollIntoView({ behavior: 'smooth' }) },
        ],
    },
    { label: 'FAQ', href: '#faq', action: () => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }) },
  ],
});

const hero_agent = (): HeroData => {
    const techSeeds = ['software-development', 'machine-learning', 'cloud-hosting', 'network-security', 'artificial-intelligence', 'big-data'];
    return {
        slides: Array.from({ length: 6 }, (_, i) => ({
            image: `https://picsum.photos/seed/${techSeeds[i]}/1200/800`,
            title: `Innovative Solution, Slide ${i + 1}`,
            description: [
            `Discover the future of technology with our groundbreaking solutions. We specialize in creating seamless, intuitive, and powerful digital experiences that drive growth and engagement for businesses of all sizes. Our approach combines cutting-edge technology with user-centric design principles.`,
            `At the core of our philosophy is a commitment to excellence. We meticulously craft every detail, ensuring that our products are not only functional but also elegant and enjoyable to use. This dedication to quality sets us apart and delivers tangible results for our clients.`,
            `From initial concept to final deployment, our team of experts works collaboratively with you to bring your vision to life. We leverage agile methodologies to adapt to changing requirements and deliver solutions that exceed expectations, on time and within budget.`,
            `Explore our portfolio to see how we've helped other companies transform their operations and achieve their strategic goals. Let's build something amazing together.`
            ]
        })),
        ctaPrimary: { text: 'Get Started', action: () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) },
        ctaSecondary: { text: 'Contact Us', action: () => { /* This will be handled in App.tsx */ } },
    };
};

const about_agent = (): AboutData => ({
    title: 'About',
    mission: {
        title: 'Our Mission',
        text: 'To empower businesses with transformative digital solutions, leveraging AI and cutting-edge technology to drive innovation, efficiency, and growth. We are committed to building intelligent systems that solve real-world problems.'
    },
    vision: {
        title: 'Our Vision',
        text: 'To be a global leader in agent-driven system design, creating a future where technology seamlessly integrates with human potential to create smarter, more connected, and more productive societies.'
    },
    team: [
        { name: 'Hifazat', role: 'Lead Architect', image: 'https://picsum.photos/seed/ai-hifazat-profile/200/200' },
        { name: 'Danish', role: 'Senior Developer', image: 'https://picsum.photos/seed/developer-male-soft/200/200' },
        { name: 'Syed Atif', role: 'UI/UX Designer', image: 'https://picsum.photos/seed/designer-male-soft/200/200' },
        { name: 'Burhan', role: 'Project Manager', image: 'https://picsum.photos/seed/manager-female-soft/200/200' },
    ],
});

const footer_agent = (): FooterData => ({
    columns: [
        {
            title: 'Quick Links',
            links: [
                { label: 'Home', href: '#hero', action: () => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }) },
                { label: 'About', href: '#about', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
                { label: 'Services', href: '#services', action: () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) },
            ],
        },
        {
            title: 'Legal',
            links: [
                { label: 'Privacy Policy', href: '#' },
                { label: 'Terms of Service', href: '#' },
            ],
        },
    ],
    contactInfo: { phone: '03323403208', email: 'hifazatsahill@gmail.com' },
    socialLinks: [
        { icon: 'github', href: 'https://github.com/hifazatsahill' },
        { icon: 'linkedin', href: 'https://www.linkedin.com/in/hifazat-ud-din-98714120a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' },
        { icon: 'twitter', href: 'https://x.com/HifazatSahill?t=ar2uuxuju-OFUDy62DwGdw&s=09' },
    ],
});

const faq_agent = (): FAQItem[] => ([
    { question: 'How do I contact support?', answer: 'Use the Contact form or call 03323403208 or email hifazatsahill@gmail.com.' },
    { question: 'What services do you offer?', answer: 'We offer Web Development, ML Integration, DevOps, and Technology Consulting. See the Services section for more details.' },
    { question: 'Do you provide maintenance?', answer: 'Yes, we offer various maintenance and support plans tailored to your needs. Please contact us for more information.' },
    { question: 'How is my data protected?', answer: 'We prioritize security by using encrypted transport (HTTPS), sanitizing all inputs, and never exposing secrets to client-side code. Our infrastructure is built on secure, industry-standard practices.' },
    { question: 'Can I request custom ML features?', answer: 'Absolutely. We specialize in creating custom machine learning solutions. Use the contact form to send us your project details.' },
    { question: 'What is the refund policy?', answer: 'Refund policies are determined by the specific terms outlined in your project contract. Please refer to your agreement or contact us for clarification.' },
]);

const locations_agent = (): LocationItem[] => ([
    { 
        id: 'location-hunza', 
        name: 'Hunza Valley', 
        description: [
            'Known for its rugged beauty, the Hunza Valley is a mountainous valley in the Gilgit-Baltistan region. It was formerly a princely state.',
            'The valley is surrounded by several high peaks, including Rakaposhi, Hunza Peak, and Passu Sar, offering breathtaking views and trekking opportunities.'
        ], 
        image: 'https://picsum.photos/seed/hunza-valley-pakistan/800/600',
        learnMoreUrl: 'https://www.tripadvisor.com/Attraction_Review-g469409-d600350-Reviews-Hunza_Valley-Hunza_Gilgit_Baltistan.html'
    },
    { 
        id: 'location-skardu', 
        name: 'Skardu Valley', 
        description: [
            'Skardu is the main town of the Baltistan region, serving as the capital of Skardu District. It is located at the confluence of the Indus and Shigar Rivers.',
            'The area is a gateway to some of the world\'s highest peaks, including K2, and is famous for its beautiful lakes like Satpara and Kachura.'
        ], 
        image: 'https://picsum.photos/seed/skardu-picture/800/600',
        learnMoreUrl: 'https://visitgilgitbaltistan.gov.pk/district/id/3#:~:text=District%20Skardu%20in%20Baltistan%20Division%20is%20located,manifestation%20of%20hospitality%20and%20respect%20for%20tourists.'
    },
    { 
        id: 'location-naran', 
        name: 'Naran & Kaghan', 
        description: [
            'The Kaghan Valley is an alpine valley in the Khyber Pakhtunkhwa Province, famous for its pristine lakes, lush green meadows, and snow-capped peaks.',
            'Naran, a bustling tourist town, serves as a base for exploring attractions like Lake Saiful Muluk, Babusar Top, and Lalazar Meadows.'
        ], 
        image: 'https://picsum.photos/seed/beautiful-naran-kaghan/800/600',
        learnMoreUrl: 'https://www.visitswatvalley.com/naran-kaghan/'
    },
    { 
        id: 'location-neelum', 
        name: 'Neelum Valley', 
        description: [
            'Neelum Valley is a 144 km long bow-shaped valley in Azad Kashmir, renowned for its lush green forests, freshwater streams, and beautiful mountains.',
            'Its serene beauty and charming villages like Keran and Sharda make it a perfect escape for nature lovers and those seeking tranquility.'
        ], 
        image: 'https://picsum.photos/seed/neelum-valley-pakistan/800/600',
        learnMoreUrl: 'https://rozefstourism.com/neelum-valley-complete-guide/#:~:text=Neelum%20Valley%20is%20located%20in%20the%20northernmost,know%20about%20this%20beautiful%20destination%20in%20AJK.'
    },
    { 
        id: 'location-fairy-meadows', 
        name: 'Fairy Meadows', 
        description: [
            'Fairy Meadows is a breathtaking grassland near one of the base camp sites of the Nanga Parbat, located in Gilgit-Baltistan.',
            'Accessible via a thrilling jeep track and a hike, it offers an unparalleled view of the "Killer Mountain" and is a place of serene, untouched beauty.'
        ], 
        image: 'https://picsum.photos/seed/fairy-meadows-pakistan/800/600',
        learnMoreUrl: 'https://adventurepakistan.com/travel/fairy-meadows-rakaposhi-base-camp-trekking/'
    },
    { 
        id: 'location-astore', 
        name: 'Astore Valley', 
        description: [
            'Astore Valley is renowned for its diverse landscapes, from lush green meadows to arid, high-altitude deserts. It\'s the gateway to Deosai National Park, the \'Land of Giants\'.',
            'The valley offers stunning views of Nanga Parbat from its southern side and is a hub for trekkers and nature enthusiasts exploring its numerous lakes and pastures.'
        ], 
        image: 'https://picsum.photos/seed/astore-valley-pakistan/800/600',
        learnMoreUrl: 'https://visitgilgitbaltistan.gov.pk/district/id/9'
    },
]);


const contact_agent = (formData: ContactFormData): { status: 'sent' | 'failed', message: string } => {
    console.log('--- Contact Agent ---');
    console.log('Received submission:', formData);
    // Simulate input validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        console.error('Validation failed: Missing fields');
        return { status: 'failed', message: 'Please fill out all required fields.' };
    }
    // Simulate sending email
    console.log(`Simulating email send to hifazatsahill@gmail.com...`);
    // Simulate success
    return { status: 'sent', message: 'Thank you for your message! We will get back to you shortly.' };
};

const help_agent = async (query: string): Promise<string> => {
    const disallowedQueries = ['illegal', 'harmful', 'unethical', 'dangerous'];
    if (disallowedQueries.some(term => query.toLowerCase().includes(term))) {
        return "I am unavailable for this query. Please input a valid query.";
    }

    try {
        if (!process.env.API_KEY) {
            return "Help agent is not configured. Missing API Key.";
        }

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

        const prompt = `You are a friendly and helpful customer support agent for a company called "Discover World". A user has asked the following question: "${query}". Provide a concise and helpful answer. If the question is outside your scope as a a support agent, politely say you cannot help with that.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Gemini API error in help_agent:", error);
        return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
    }
};

const veo_agent = async (payload: { imageBase64: string; mimeType: string; aspectRatio: '16:9' | '9:16' }): Promise<{ videoUrl: string } | { error: string }> => {
    try {
        if (!process.env.API_KEY) {
            return { error: "Veo agent is not configured. Missing API Key." };
        }

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        let operation = await ai.models.generateVideos({
            model: 'veo-3.1-fast-generate-preview',
            image: {
                imageBytes: payload.imageBase64,
                mimeType: payload.mimeType,
            },
            config: {
                numberOfVideos: 1,
                resolution: '720p',
                aspectRatio: payload.aspectRatio,
            }
        });

        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 10000));
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (!downloadLink) {
            return { error: 'Video generation failed or returned no link.' };
        }

        const videoUrl = `${downloadLink}&key=${process.env.API_KEY}`;
        
        return { videoUrl };

    } catch (error: any) {
        console.error("Gemini API error in veo_agent:", error);
        return { error: error.message || "An unexpected error occurred during video generation." };
    }
};


// FIX: Add 'generateVeoVideo' to the Intent union type to allow dispatching video generation requests.
type Intent = 'getHeaderData' | 'getHeroData' | 'getAboutData' | 'getServicesData' | 'getFAQData' | 'getFooterData' | 'sendContactForm' | 'getHelpResponse' | 'generateVeoVideo' | 'getLocationsData';

// --- TOP-LEVEL MONITORING AGENT ---

export const monitoringAgentDispatcher = async (
    request: { intent: Intent; payload?: any; }
): Promise<{ agent: string; result: any; }> => {
    console.log(`[Monitoring Agent] Dispatching intent: ${request.intent}`);
    let result: any;
    let agent: string;

    switch (request.intent) {
        case 'getHeaderData':
            result = header_agent();
            agent = 'header_agent';
            break;
        case 'getHeroData':
            result = hero_agent();
            agent = 'hero_agent';
            break;
        case 'getAboutData':
            result = about_agent();
            agent = 'about_agent';
            break;
        case 'getServicesData':
            // In a real app, this might take a payload to filter services
            const services_agent = (): Service[] => ([
                { id: 'service-web-dev', title: 'Web Development', description: ['We build modern, responsive, and scalable web applications using the latest technologies. Our solutions are tailored to your specific business needs, ensuring a unique and effective online presence.', 'From single-page applications to complex enterprise platforms, we deliver high-quality code and exceptional user experiences. Our development process is transparent and collaborative.'], image: 'https://picsum.photos/seed/computer/800/600' },
                { id: 'service-ml-integration', title: 'ML Integration', description: ['Unlock the power of artificial intelligence by integrating machine learning models into your applications. We help you leverage data to create smarter, more efficient, and personalized user experiences.', 'Our expertise spans natural language processing, computer vision, and predictive analytics. We can build and deploy custom models or integrate with leading AI services to give you a competitive edge.'], image: 'https://picsum.photos/seed/ai-robot-brain-soft/800/600' },
                { id: 'service-devops', title: 'DevOps & Cloud Solutions', description: ['Streamline your development and deployment pipelines with our DevOps expertise. We implement CI/CD, containerization, and infrastructure-as-code to accelerate your time-to-market.', 'We also design and manage robust, scalable, and cost-effective cloud architectures on platforms like AWS, Google Cloud, and Azure, ensuring your application is always available and performant.'], image: 'https://picsum.photos/seed/cloud-servers-data-soft/800/600' },
                { id: 'service-consulting', title: 'Technology Consulting', description: ['Navigate the complexities of the digital landscape with our strategic technology consulting. We provide expert guidance to help you make informed decisions about your technology stack, architecture, and digital strategy.', 'Our goal is to align your technology investments with your business objectives, driving innovation and ensuring long-term success.'], image: 'https://picsum.photos/seed/modern-tech/800/600' },
            ]);
            result = services_agent();
            agent = 'services_agent';
            break;
        case 'getFAQData':
            result = faq_agent();
            agent = 'faq_agent';
            break;
        case 'getLocationsData':
            result = locations_agent();
            agent = 'locations_agent';
            break;
        case 'getFooterData':
            result = footer_agent();
            agent = 'footer_agent';
            break;
        case 'sendContactForm':
            result = contact_agent(request.payload as ContactFormData);
            agent = 'contact_agent';
            break;
        case 'getHelpResponse':
            result = await help_agent(request.payload as string);
            agent = 'help_agent';
            break;
        // FIX: Add a case for 'generateVeoVideo' to handle video generation requests by calling the new 'veo_agent'.
        case 'generateVeoVideo':
            result = await veo_agent(request.payload);
            agent = 'veo_agent';
            break;
        default:
            throw new Error(`Unknown intent: ${request.intent}`);
    }

    console.log(`[Monitoring Agent] Intent '${request.intent}' handled by '${agent}'`);
    return { agent, result };
};