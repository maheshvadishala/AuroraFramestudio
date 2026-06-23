/* AuroraFrame Studios - Redesigned Global JS Controller */

// Global 10 Packages Data
const packagesData = {
    "wedding": {
        title: "Wedding Photography",
        price: "₹25,999",
        hours: "12 Hours",
        photographers: "2 Candid Photographers + 1 Videographer",
        edited_photos: "500 Edited High-Res Photos",
        video: "Full HD Cinematic Film (20-30 min) + Trailer (3 min)",
        album: "1 Premium Leather-Bound Album (12x15, 50 Pages)",
        description: "Capture your special day with our ultimate cinematic wedding photography and videography experience. We focus on natural expressions, luxury styling, and capturing every emotional moment from prep to final send-off.",
        features: [
            "Full Day Coverage (12 Hours)",
            "Premium Leather-bound Album (50 Pages)",
            "500 Edited High-Resolution Photos",
            "Full HD Cinematic Video & Highlights",
            "Drone Coverage Included (Permissions permitting)",
            "2 Candid Photographers + 1 Videographer"
        ],
        timeline: [
            { title: "Pre-shoot Consultation", desc: "Aligning on style preferences, locations, schedules, and important family moments." },
            { title: "Prep & Detail Shots", desc: "Capturing behind-the-scenes preparation, outfits, jewelry, invitations, and family moments." },
            { title: "Ceremony & Rituals", desc: "High-speed multi-angle capture of vows, exchange of rings/garlands, and critical rituals." },
            { title: "Creative Couple Portraits", desc: "Dedicated creative photoshoot at the venue during golden hour." },
            { title: "Reception & Celebration", desc: "Coverage of dances, speeches, guest greetings, cake cutting, and farewells." }
        ],
        deliverables: [
            { icon: "fa-images", text: "500+ Edited High-Res Digital JPGs" },
            { icon: "fa-book-open", text: "1 Premium Leather Album (12x15)" },
            { icon: "fa-film", text: "Cinematic Film (20-30 min) + Promo Trailer" },
            { icon: "fa-cloud-arrow-up", text: "Online Gallery Access (1 Year Archive)" }
        ],
        reviews: [
            { name: "Rohit & Priya", text: "AuroraFrame captured our wedding like an absolute fairytale! The team was so professional, yet felt like family. The cinematic trailer makes us cry every single time.", rating: 5 },
            { name: "Aarav & Meera", text: "Remarkable eye for detail. They caught the small, candid moments that we completely missed in the wedding rush. The premium album is stunningly crafted.", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "pre-wedding": {
        title: "Pre-Wedding Photography",
        price: "₹14,999",
        hours: "6 Hours",
        photographers: "1 Candid Photographer + 1 Assistant",
        edited_photos: "100 Edited High-Res Photos",
        video: "Short Cinematic Reel (1-2 min) in 4K",
        album: "Mini Hardcover Companion Book (20 Pages)",
        description: "Celebrate your love story before the big day. Our pre-wedding shoot features romantic, high-fashion outdoor captures in beautiful scenic locations, accompanied by a cinematic video reel.",
        features: [
            "Outdoor Shoot (6 Hours Coverage)",
            "100 Professionally Edited Photos",
            "Short Cinematic Video Reel (1-2 min)",
            "2 Location Shoots (within city limit)",
            "3 Outfit Changes Allowed",
            "Props Support Available"
        ],
        timeline: [
            { title: "Concept & Styling", desc: "Collaborating on outfits, themes, aesthetic lighting, and choosing locations." },
            { title: "Session One (Scenic Landscape)", desc: "Capturing wide cinematic landscapes, romantic poses, and natural candids." },
            { title: "Session Two (Golden Hour)", desc: "Warm backlighting session focused on intimate, emotive close-ups." }
        ],
        deliverables: [
            { icon: "fa-images", text: "100+ High-Resolution Edited Images" },
            { icon: "fa-video", text: "Cinematic Love Story Reel (4K resolution)" },
            { icon: "fa-folder-open", text: "All Raw Negative Images Delivered" },
            { icon: "fa-cloud-arrow-up", text: "Online Gallery Access (6 Months)" }
        ],
        reviews: [
            { name: "Siddharth & Rhea", text: "We were so nervous about posing, but the photographers guided us so easily. The video reel felt like a Bollywood teaser! Absolutely worth it.", rating: 5 },
            { name: "Vikram & Ananya", text: "The locations suggested were breathtaking. The lighting team worked miracles during the sunset shoot. Incredible experience!", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1529636798458-92182e65f3d7?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1507504038482-7621c37b3f9d?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "engagement": {
        title: "Engagement Photography",
        price: "₹10,999",
        hours: "5 Hours",
        photographers: "1 Lead Photographer + 1 Assistant",
        edited_photos: "80 Edited High-Res Photos",
        video: "Short Ceremony Highlight Reel (2-3 min)",
        album: "Mini Hardcover Companion Book (20 Pages)",
        description: "Capture the promise of forever. We document the ring exchange ceremony, the family gathering, and the intimate couples portrait session in cinematic details.",
        features: [
            "5 Hours Ceremony Coverage",
            "80 Professionally Edited Photos",
            "Highlights Video Reel (2-3 min)",
            "Detailed Ring Close-Ups",
            "Couples Session at Venue",
            "High Quality Digital Delivery"
        ],
        timeline: [
            { title: "Prep & Decor Focus", desc: "Photographing details of rings, welcome setups, and guest gathering." },
            { title: "Ring Exchange & Vows", desc: "Focusing on immediate close-ups of the ring exchange and family joy." },
            { title: "Couples Portraiture", desc: "Private creative session at the venue utilizing decorative backdrops." }
        ],
        deliverables: [
            { icon: "fa-images", text: "80+ Retouched Digital JPGs" },
            { icon: "fa-video", text: "Ceremony Highlights Video Reel" },
            { icon: "fa-cloud-arrow-up", text: "Online Gallery Access (6 Months)" }
        ],
        reviews: [
            { name: "Varun & Ishita", text: "They captured our ring ceremony so beautifully. The candid photos of our parents laughing are our absolute favorites.", rating: 5 },
            { name: "Kabir & Kiara", text: "Professional, punctual, and highly creative. The ring macro shots look spectacular.", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1464790719320-516ecd75af6c?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1537907690979-ee8e01276184?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "birthday": {
        title: "Birthday Photography",
        price: "₹7,999",
        hours: "4 Hours",
        photographers: "1 Candid Photographer",
        edited_photos: "150 Edited High-Res Photos",
        video: "Highlights Video Reel (2 min) in Full HD",
        album: "Mini Softcover Album (20 Pages, Optional)",
        description: "Make birthdays unforgettable! We capture all the joy, laughter, interactions, cake-cutting, and detailed decor of your celebration with vibrant photography and highlights.",
        features: [
            "4 Hours Event Coverage",
            "150 Professionally Edited Photos",
            "Short Event Highlights Video (2 min)",
            "Candid Portraiture of Guests",
            "Decor & Cake Detail Shoot",
            "Single Photographer + Single videographer"
        ],
        timeline: [
            { title: "Venue & Decor Details", desc: "Capturing themed decorations, cake setups, lighting, and empty venue shots." },
            { title: "Guest Arrival & Candids", desc: "Photographing kids playing, greetings, guest portraits, and activities." },
            { title: "Ceremony & Cake Cutting", desc: "Dedicated high-speed shooting during cake cutting and birthday song." },
            { title: "Group & Family Portraits", desc: "Structured group portraits and family snaps in front of the stage." }
        ],
        deliverables: [
            { icon: "fa-images", text: "150+ Vibrant Edited Photos" },
            { icon: "fa-video", text: "Event Highlights Reel (1080p)" },
            { icon: "fa-cloud-arrow-up", text: "Digital Download Gallery Link" }
        ],
        reviews: [
            { name: "Kunal Sharma", text: "Booked them for my son's 1st birthday. They captured the children's expressions so wonderfully. They were highly patient and professional.", rating: 5 },
            { name: "Neha Sen", text: "Awesome highlights video. It completely captured the energetic vibe of our party. Highly recommend for any social gatherings.", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "baby": {
        title: "Baby Shoot Photography",
        price: "₹5,999",
        hours: "3 Hours",
        photographers: "1 Specialized Newborn Photographer",
        edited_photos: "50 Edited High-Res Photos",
        video: "Baby Highlights Reel (1 min, Optional)",
        album: "Matte Finish Mini Hardcover Album (15 Pages)",
        description: "Adorable pictures of your little ones! Conducted in a clean, sanitized, and warm environment, we capture your baby's cute expressions using premium outfits, setups, and props.",
        features: [
            "Studio Shoot (3 Hours Coverage)",
            "Curated Props, Wraps & Baskets Included",
            "50 Professionally Edited Photos",
            "Comfort-Focused Ambient Temperature",
            "Parent-Baby Interaction Shots Included",
            "Safety-Trained Photographer"
        ],
        timeline: [
            { title: "Set Preparation", desc: "Pre-heating and sanitizing the room; styling outfits and baskets." },
            { title: "Prop Poses", desc: "Patience-first newborn/toddler sleep posing in props with soft studio lighting." },
            { title: "Candid Play Session", desc: "Capturing expressions during play, giggling, and parent interaction." }
        ],
        deliverables: [
            { icon: "fa-images", text: "50+ Magazine Quality Baby Portraits" },
            { icon: "fa-book", text: "Premium Mini Hardcover Album" },
            { icon: "fa-cloud-arrow-up", text: "Private Online Gallery Download" }
        ],
        reviews: [
            { name: "Pooja Malhotra", text: "The studio was so clean and baby-friendly. The photographer took so much care, waiting patiently when the baby was fussy. Beautiful results!", rating: 5 },
            { name: "Rishabh Patel", text: "Incredibly cute setups. The quality of editing is clean and soft. These photos are a treasure for our lifetime.", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1504482421598-80f3b04787a7?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1544126592-807dac215a17?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "maternity": {
        title: "Maternity Photography",
        price: "₹8,999",
        hours: "4 Hours",
        photographers: "1 Lead Photographer + 1 Styling Assistant",
        edited_photos: "60 Edited High-Res Photos",
        video: "Short Cinematic Glow Reel (1 min)",
        album: "Elite Hardcover Album (20 Pages)",
        description: "Celebrate the grace of new beginnings. We offer a luxury, comfortable maternity photoshoot experience with customized gowns, soft lighting, and heartwarming couple portraits.",
        features: [
            "Studio or Outdoor Shoot (4 Hours)",
            "Luxury Gowns & Styling Assistant",
            "60 Professionally Edited Photos",
            "Partners & Siblings Integration",
            "Comfort-first posing directions",
            "Private digital download access"
        ],
        timeline: [
            { title: "Gown Fitting & Styling", desc: "Curating luxury backdrops and testing comfortable poses." },
            { title: "Solo Portraits", desc: "Elegant spotlight and silhouette captures celebrating pregnancy shape." },
            { title: "Family Portraits", desc: "Warm, candid interactions with partner and siblings." }
        ],
        deliverables: [
            { icon: "fa-images", text: "60+ Magazine Quality Maternity Portraits" },
            { icon: "fa-book-open", text: "1 Hardcover Elite Album (8x10)" },
            { icon: "fa-cloud-arrow-up", text: "Online Gallery Access (6 Months)" }
        ],
        reviews: [
            { name: "Megha Gupta", text: "I felt like a queen during the shoot! The dresses provided were gorgeous, and the posing assistant was so helpful in keeping me comfortable.", rating: 5 },
            { name: "Aman & Divya", text: "Highly professional team. The lighting and editing are exceptionally clean. A memorable experience.", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1576487222756-f6d35706599b?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1590082729906-8d0de1d06371?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1598966739654-5e9a2e0db168?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "fashion": {
        title: "Fashion Photography",
        price: "₹12,999",
        hours: "5 Hours",
        photographers: "1 Senior Editorial Photographer + 1 Assistant",
        edited_photos: "30 High-End Beauty Edited Photos",
        video: "Editorial Behind-The-Scenes Video (1 min)",
        album: "Digital Portfolio PDF & Print Layout Comp-Card",
        description: "Build an outstanding modeling portfolio or commercial lookbook. Experience premium studio lighting configurations, editorial styling guidance, and high-end beauty retouching.",
        features: [
            "Studio & Outdoor Locations (5 Hours)",
            "Professional Studio Lighting & Modifiers",
            "30 High-End Beauty Retouched Images",
            "Digital Portfolio PDF & Comp-Card",
            "All Raw Files Delivered on Drive",
            "1 Professional Lighting Assistant"
        ],
        timeline: [
            { title: "Editorial Brainstorming", desc: "Setting moodboards, makeup preferences, styling direction, and shotlist curation." },
            { title: "Look 1 & 2 (Studio Editorial)", desc: "High-contrast modeling session using color gels and spotlight setups." },
            { title: "Look 3 (Urban Outdoor)", desc: "Street-style natural light photoshoot to showcase motion and garments." }
        ],
        deliverables: [
            { icon: "fa-images", text: "30 High-End Magazine Retouched Images" },
            { icon: "fa-id-card", text: "Digital Comp-Card & Portfolio PDF" },
            { icon: "fa-hard-drive", text: "All Raw Unedited Negatives (CR3)" },
            { icon: "fa-cloud-arrow-up", text: "Online Gallery Access (1 Year Archive)" }
        ],
        reviews: [
            { name: "Varun Roy (Model)", text: "Excellent lighting work. They really understand angles and how to highlight clothing textiles. The final edits look ready for a magazine cover.", rating: 5 },
            { name: "Sanya Gupta", text: "Highly professional shoot. The team helped me with posing and expressions. The comp-card generated has already helped me bag 2 modeling gigs!", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1496449903678-c8dd735014da?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "corporate": {
        title: "Corporate Events",
        price: "₹11,999",
        hours: "6 Hours",
        photographers: "2 Event Photographers",
        edited_photos: "200 Edited Event Photos",
        video: "Corporate Summary Video (2-3 min)",
        album: "Digital Archive Delivery only",
        description: "Capture the essence of your brand's events. We provide corporate summits, seminars, product launches, panel discussions, and gala dinner photography with quick turnaround.",
        features: [
            "6 Hours Professional Event Coverage",
            "200 High-Res Edited Photos",
            "Event Summary Highlights Film (2-3 min)",
            "Speaker Headshots & Panel Captures",
            "Next-day press preview deliveries",
            "Dual angles coverage"
        ],
        timeline: [
            { title: "Keynote & Stage setup", desc: "Aligning on speaker orders, stage lighting, and press wall locations." },
            { title: "Event Capture", desc: "Documenting speakers, panel presentations, guest reactions, and branding." },
            { title: "Social & Networking", desc: "Candid headshots, award ceremonies, and evening networking gala." }
        ],
        deliverables: [
            { icon: "fa-images", text: "200+ High-Res Corporate Photos" },
            { icon: "fa-video", text: "Highlights Wrap-Up Video (1080p)" },
            { icon: "fa-bolt", text: "Next-Day Press Photo Delivery (10 photos)" },
            { icon: "fa-cloud-arrow-up", text: "Digital Download Portal Link" }
        ],
        reviews: [
            { name: "Prerna Roy (HR Dir)", text: "Very professional. They worked around the speakers without disrupting the event, and the next-day press images were incredibly helpful for PR.", rating: 5 },
            { name: "Alok Gupta (TechCorp)", text: "Top-notch event highlight film. It captured the massive scale of our annual summit perfectly. Will book again.", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "drone": {
        title: "Drone Photography",
        price: "₹6,999",
        hours: "3 Hours",
        photographers: "1 Certified Drone Pilot / Videographer",
        edited_photos: "30 Edited High-Res Aerial Stills",
        video: "4K Raw Aerial Clips + 1 Edited Drone Montage (2 min)",
        album: "Digital Delivery Only",
        description: "Elevate your visuals with spectacular aerial photography. Perfect for establishing outdoor wedding venues, real estate projects, and grand landscapes with movie-grade resolution.",
        features: [
            "3 Hours Venue Aerial Session",
            "30 Edited Aerial Photography Stills",
            "Edited Drone Video Montage (2 min)",
            "4K Ultra-HD Camera Drone Sensor",
            "Licensed Remote Drone Operator",
            "Raw footage delivered on request"
        ],
        timeline: [
            { title: "Flight Safety Check", desc: "Assessing wind, obstacles, airspace permissions, and flight paths." },
            { title: "Aerial Stills Curation", desc: "Shooting high-altitude panoramas, venue architecture, and symmetry." },
            { title: "Cinematic Motions", desc: "Executing orbit, orbit, crane, and dolly cinematic drone movements." }
        ],
        deliverables: [
            { icon: "fa-images", text: "30+ High Resolution Aerial Stills" },
            { icon: "fa-video", text: "4K Edited Aerial Montage (2 min)" },
            { icon: "fa-file-video", text: "All raw 4K video clips" }
        ],
        reviews: [
            { name: "Rahul Deshmukh", text: "Added the drone package to our outdoor wedding. The wide shots of the resort next to the beach are breathtaking! Absolutely stunning.", rating: 5 },
            { name: "Simran Johar", text: "Clean and stable 4K footage. The pilot executed precise flight maneuvers safely. Great output quality.", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80"
        ]
    },
    "videography": {
        title: "Videography",
        price: "₹9,999",
        hours: "5 Hours",
        photographers: "1 Senior Cinematographer + 1 Lighting Tech",
        edited_photos: "N/A (Video Exclusive)",
        video: "Cinematic Highlights Video (3-5 min) in Full HD",
        album: "N/A",
        description: "Premium film and videography services. From documentary event highlights to high-end social media reels, commercial ads, and creative musical videos.",
        features: [
            "5 Hours Cinematic Video Coverage",
            "Cinematic Highlights Video (3-5 min)",
            "Professional Gimbal & Audio Rig",
            "Color Graded Cine-Tones Finish",
            "Social Media Friendly reels formats",
            "1 Assistant Lighting Tech"
        ],
        timeline: [
            { title: "Script & Moodboard", desc: "Collaborating on audio tracks, flow, interview prompts, and style direction." },
            { title: "Shoot & Record", desc: "Capturing details, active b-rolls, talking heads, and high-fidelity audio." },
            { title: "Color Grading & Editing", desc: "Post-processing audio sync, sound effects, and color grading filters." }
        ],
        deliverables: [
            { icon: "fa-video", text: "3-5 Minute Cinematic Highlight Film" },
            { icon: "fa-mobile-screen", text: "2 Social Media optimized Reels (9:16)" },
            { icon: "fa-microphone-lines", text: "High Fidelity Audio Recordings" },
            { icon: "fa-cloud-arrow-up", text: "Digital Download Portal (6 Months Archive)" }
        ],
        reviews: [
            { name: "Priya Sinha", text: "Booked for our fashion brand promo. The video looks extremely premium! The color grading is exactly what we wanted.", rating: 5 },
            { name: "Rohit Khanna", text: "Outstanding cinematography. The sound design and musical choices fit the corporate film perfectly.", rating: 5 }
        ],
        images: [
            "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=600&q=80"
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Inject WhatsApp CSS dynamically
    const waStyle = document.createElement("style");
    waStyle.innerHTML = `
        .floating-wa-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background-color: #25D366;
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            box-shadow: 0 4px 12px rgba(37,211,102,0.4);
            z-index: 1000;
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            text-decoration: none;
        }
        .floating-wa-btn:hover {
            transform: scale(1.1) rotate(5deg);
            color: #fff;
        }
    `;
    document.head.appendChild(waStyle);

    // 1. Remove Splash Screen Loader
    const loader = document.getElementById("loader-screen");
    if (loader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                loader.style.opacity = "0";
                loader.style.visibility = "hidden";
            }, 600);
        });
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 2500);
    }

    // 2. Sticky Header Scroll Effect & Active Page Indicator
    const header = document.querySelector("header");
    if (header) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.classList.add("sticky");
            } else {
                header.classList.remove("sticky");
            }
        });
        
        // Active indicator logic
        const currentPath = window.location.pathname.split("/").pop();
        const navLinksList = document.querySelectorAll(".nav-links a");
        navLinksList.forEach(link => {
            const linkPath = link.getAttribute("href");
            if (linkPath === currentPath || (currentPath === "" && linkPath === "index.html")) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    }

    // 3. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("fa-bars");
            menuToggle.classList.toggle("fa-xmark");
        });
    }

    // 4. Back-To-Top Button
    const backToTop = document.getElementById("back-to-top");
    if (backToTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                backToTop.classList.add("active");
            } else {
                backToTop.classList.remove("active");
            }
        });
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 5. Scroll Animations (Intersection Observer)
    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
        
        revealElements.forEach(el => observer.observe(el));
    }

    // 6. Testimonial Slider (Only on home page)
    const testSlides = document.querySelectorAll(".testimonial-slide");
    const dots = document.querySelectorAll(".testimonial-dots .dot");
    if (testSlides.length > 0 && dots.length > 0) {
        let currentTestimonial = 0;
        let testInterval;
        
        const showTestimonial = (n) => {
            testSlides.forEach(s => s.classList.remove("active"));
            dots.forEach(d => d.classList.remove("active"));
            
            testSlides[n].classList.add("active");
            dots[n].classList.add("active");
            currentTestimonial = n;
        };
        
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                clearInterval(testInterval);
                showTestimonial(index);
                startTestimonialShow();
            });
        });
        
        const startTestimonialShow = () => {
            testInterval = setInterval(() => {
                let next = (currentTestimonial + 1) % testSlides.length;
                showTestimonial(next);
            }, 6000);
        };
        
        startTestimonialShow();
    }

    // 7. Gallery Category Filters and Lightbox (Gallery Page)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".masonry-item");
    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                filterButtons.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                
                const filterValue = btn.getAttribute("data-filter");
                
                galleryItems.forEach(item => {
                    if (filterValue === "all" || item.classList.contains(filterValue)) {
                        item.style.display = "block";
                        setTimeout(() => item.style.opacity = "1", 50);
                    } else {
                        item.style.opacity = "0";
                        setTimeout(() => item.style.display = "none", 400);
                    }
                });
            });
        });
    }

    // Gallery Lightbox Modal
    const lightboxTriggers = document.querySelectorAll(".lightbox-trigger");
    const lightboxModal = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");
    
    if (lightboxTriggers.length > 0 && lightboxModal && lightboxImg) {
        let activeImages = [];
        let currentIdx = 0;
        
        const updateActiveImagesList = () => {
            activeImages = [];
            document.querySelectorAll(".masonry-item").forEach(item => {
                if (item.style.display !== "none") {
                    const img = item.querySelector("img");
                    const title = item.querySelector(".masonry-hover h4")?.innerText || "";
                    const category = item.querySelector(".masonry-hover p")?.innerText || "";
                    activeImages.push({
                        src: img.src,
                        caption: title ? `${title} (${category})` : category
                    });
                }
            });
        };
        
        const openLightbox = (src) => {
            updateActiveImagesList();
            currentIdx = activeImages.findIndex(img => img.src === src);
            if (currentIdx === -1) currentIdx = 0;
            
            showLightboxImage();
            lightboxModal.classList.add("active");
        };
        
        const showLightboxImage = () => {
            const currentImg = activeImages[currentIdx];
            lightboxImg.src = currentImg.src;
            if (lightboxCaption && currentImg.caption) {
                lightboxCaption.innerText = currentImg.caption;
            }
        };
        
        lightboxTriggers.forEach(trigger => {
            trigger.addEventListener("click", (e) => {
                const item = e.target.closest(".masonry-item");
                const imgSrc = item.querySelector("img").src;
                openLightbox(imgSrc);
            });
        });
        
        if (lightboxClose) {
            lightboxClose.addEventListener("click", () => {
                lightboxModal.classList.remove("active");
            });
        }
        
        if (lightboxPrev) {
            lightboxPrev.addEventListener("click", () => {
                currentIdx = (currentIdx - 1 + activeImages.length) % activeImages.length;
                showLightboxImage();
            });
        }
        
        if (lightboxNext) {
            lightboxNext.addEventListener("click", () => {
                currentIdx = (currentIdx + 1) % activeImages.length;
                showLightboxImage();
            });
        }
        
        lightboxModal.addEventListener("click", (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove("active");
            }
        });
    }

    // 8. Dynamic Package Details Loader (Package Details Page)
    const packageDetailsContainer = document.getElementById("package-details-load");
    if (packageDetailsContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const pkgKey = urlParams.get("pkg") || "wedding";
        
        const pkg = packagesData[pkgKey];
        if (pkg) {
            document.title = `${pkg.title} Details | AuroraFrame Studios`;
            
            const pkgTitleHeader = document.getElementById("header-package-title");
            if (pkgTitleHeader) pkgTitleHeader.innerText = pkg.title;
            
            // Build what's included
            let deliverablesHTML = pkg.deliverables.map(del => `
                <div class="deliverable-item">
                    <div class="deliverable-icon"><i class="fa-solid ${del.icon}"></i></div>
                    <p>${del.text}</p>
                </div>
            `).join("");
            
            // Build timeline
            let timelineHTML = pkg.timeline.map(step => `
                <div class="timeline-step">
                    <h4>${step.title}</h4>
                    <p>${step.desc}</p>
                </div>
            `).join("");
            
            // Build reviews
            let reviewsHTML = pkg.reviews.map(rev => `
                <div class="testimonial-slide active" style="position:relative; display:block; min-height:auto; margin-bottom: 30px; text-align:left;">
                    <div class="testimonial-stars">
                        ${'<i class="fa-solid fa-star"></i>'.repeat(rev.rating)}
                    </div>
                    <p style="font-size:1rem; margin-bottom:15px; font-family:var(--font-body); font-style:normal; color:var(--text-secondary);">"${rev.text}"</p>
                    <div class="client-info" style="text-align:left;">
                        <h4 style="font-size:0.95rem; margin-bottom:2px;">${rev.name}</h4>
                        <span style="font-size:0.75rem;">Verified Client</span>
                    </div>
                </div>
            `).join("");
            
            // Build images specific to that service
            let imagesHTML = pkg.images.map(img => `
                <div class="masonry-item">
                    <img src="${img}" alt="${pkg.title} Capture">
                </div>
            `).join("");

            packageDetailsContainer.innerHTML = `
                <div class="pkg-details-container">
                    <div class="pkg-details-main">
                        <div class="reveal active" style="margin-bottom: 45px;">
                            <h2>${pkg.title}</h2>
                            <p class="pkg-details-description">${pkg.description}</p>
                        </div>
                        
                        <div class="pkg-deliverables reveal active">
                            <h3>What's Included</h3>
                            <div class="deliverables-grid" style="margin-bottom: 50px;">
                                ${deliverablesHTML}
                            </div>
                        </div>

                        <div class="pkg-timeline reveal active">
                            <h3>Event Timeline Flow</h3>
                            <div class="timeline-flow">
                                ${timelineHTML}
                            </div>
                        </div>

                        <div style="margin-top: 50px;" class="reveal active">
                            <h3 style="font-size:1.8rem; text-transform:uppercase; margin-bottom:30px;">Event Gallery</h3>
                            <div class="masonry-grid" style="column-count: 2;">
                                ${imagesHTML}
                            </div>
                        </div>
                    </div>

                    <div class="pkg-details-sidebar">
                        <div class="glass-panel reveal active">
                            <span class="section-subtitle">Package Specifications</span>
                            <div class="sidebar-price">${pkg.price}</div>
                            <p style="margin-bottom:25px; font-size:0.9rem;">All-inclusive premium pricing structure. Professional styling and advanced post-production edits included.</p>
                            
                            <ul class="sidebar-pkg-info">
                                <li><span>Coverage Hours</span><span>${pkg.hours}</span></li>
                                <li><span>Crew Strength</span><span>${pkg.photographers}</span></li>
                                <li><span>Deliverable Stills</span><span>${pkg.edited_photos}</span></li>
                                <li><span>Cinematics Details</span><span>${pkg.video}</span></li>
                                <li><span>Album specifications</span><span>${pkg.album}</span></li>
                            </ul>
                            
                            <a href="booking.html?pkg=${pkgKey}" class="btn btn-primary" style="width: 100%; text-align: center; margin-top:20px; display:block;">Book This Package</a>
                            <a href="contact.html" class="btn btn-secondary" style="width: 100%; text-align: center; margin-top:10px; display:block;">Contact Us</a>
                        </div>

                        <div class="glass-panel reveal active" style="margin-top: 30px; padding: 40px 30px;">
                            <h3 style="font-size:1.2rem; text-transform:uppercase; margin-bottom:25px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom:10px;">Client Reviews</h3>
                            ${reviewsHTML}
                        </div>
                    </div>
                </div>
            `;
        } else {
            packageDetailsContainer.innerHTML = `<h2>Package Not Found</h2><p>Please browse our <a href="services.html" style="color:var(--rose)">services list</a>.</p>`;
        }
    }

    // 9. Booking Page Redesign Logic is handled inline in booking.html to ensure stepper compatibility.

    // 10. Admin Panel Functionality
    const adminLoginForm = document.getElementById("admin-login-form");
    const adminLoginContainer = document.getElementById("admin-login-container");
    const adminDashboardContainer = document.getElementById("admin-dashboard-container");
    
    if (adminLoginForm || adminDashboardContainer) {
        const token = localStorage.getItem("auroraframe_admin_token");
        
        let bookingsList = [];
        let contactsList = [];

        const loadDashboard = async () => {
            if (adminLoginContainer) adminLoginContainer.style.display = "none";
            if (adminDashboardContainer) adminDashboardContainer.style.display = "block";
            
            setupTabs();
            await fetchBookings();
            await fetchContacts();
            await fetchEmailLogs();
        };

        const setupTabs = () => {
            const tabs = document.querySelectorAll(".tab-btn");
            tabs.forEach(tab => {
                tab.addEventListener("click", () => {
                    tabs.forEach(t => t.classList.remove("active"));
                    tab.classList.add("active");
                    
                    const tabName = tab.getAttribute("data-tab");
                    document.querySelectorAll(".tab-content").forEach(c => c.style.display = "none");
                    document.getElementById(`tab-${tabName}`).style.display = "block";
                    
                    // Show search / filter controls accordingly
                    const statusFilter = document.getElementById("admin-status-filter");
                    if (statusFilter) {
                        if (tabName === "bookings") {
                            statusFilter.style.display = "block";
                        } else {
                            statusFilter.style.display = "none";
                        }
                    }
                    
                    // Reset search field and re-filter
                    const searchInput = document.getElementById("admin-search-input");
                    if (searchInput) searchInput.value = "";
                    filterRecords();
                });
            });
        };

        if (token === "auroraframe-admin-token-2026") {
            loadDashboard();
        } else {
            if (adminLoginContainer) adminLoginContainer.style.display = "block";
            if (adminDashboardContainer) adminDashboardContainer.style.display = "none";
        }

        if (adminLoginForm) {
            adminLoginForm.addEventListener("submit", async (e) => {
                e.preventDefault();
                
                const userEl = document.getElementById("admin-username");
                const passEl = document.getElementById("admin-password");
                const errUsername = document.getElementById("err-username");
                const errPassword = document.getElementById("err-password");
                const errEl = document.getElementById("login-error");
                
                let isValid = true;
                
                // Reset error messages
                if (errUsername) errUsername.style.display = "none";
                if (errPassword) errPassword.style.display = "none";
                if (errEl) errEl.style.display = "none";
                
                if (userEl && !userEl.value.trim()) {
                    if (errUsername) errUsername.style.display = "block";
                    isValid = false;
                }
                if (passEl && !passEl.value.trim()) {
                    if (errPassword) errPassword.style.display = "block";
                    isValid = false;
                }
                
                if (!isValid) return;
                
                const user = userEl ? userEl.value.trim() : "";
                const pass = passEl ? passEl.value.trim() : "";
                
                try {
                    const response = await fetch("/api/admin/login", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ username: user, password: pass })
                    });
                    
                    const result = await response.json();
                    if (response.ok && result.success) {
                        localStorage.setItem("auroraframe_admin_token", result.token);
                        loadDashboard();
                    } else {
                        if (errEl) {
                            errEl.innerText = result.error || result.message || "Invalid Username or Password.";
                            errEl.style.display = "block";
                        }
                    }
                } catch (err) {
                    console.warn("Backend auth failed, trying offline validation:", err);
                    if (user === "admin" && pass === "admin123") {
                        localStorage.setItem("auroraframe_admin_token", "auroraframe-admin-token-2026");
                        loadDashboard();
                    } else {
                        if (errEl) {
                            errEl.innerText = "Invalid Username or Password.";
                            errEl.style.display = "block";
                        }
                    }
                }
            });
        }

        const logoutBtn = document.getElementById("admin-logout");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => {
                localStorage.removeItem("auroraframe_admin_token");
                window.location.reload();
            });
        }

        const searchInput = document.getElementById("admin-search-input");
        const statusFilter = document.getElementById("admin-status-filter");
        
        if (searchInput) searchInput.addEventListener("input", filterRecords);
        if (statusFilter) statusFilter.addEventListener("change", filterRecords);

        async function fetchBookings() {
            try {
                const response = await fetch("/api/bookings", {
                    headers: { "Authorization": `Bearer ${localStorage.getItem("auroraframe_admin_token")}` }
                });
                if (response.ok) {
                    bookingsList = await response.json();
                    renderBookingsTable(bookingsList);
                    localStorage.setItem("auroraframe_bookings_backup", JSON.stringify(bookingsList));
                    return;
                }
                if (response.status === 401) {
                    throw new Error("Unauthorized");
                }
            } catch (err) {
                console.warn("Backend fetch failed, falling back to localStorage bookings:", err);
            }
            
            // Fallback to localStorage bookings
            const localBookings = localStorage.getItem("auroraframe_bookings");
            const backupBookings = localStorage.getItem("auroraframe_bookings_backup");
            let combinedBookings = [];
            
            if (backupBookings) {
                try {
                    combinedBookings = JSON.parse(backupBookings);
                } catch (e) {
                    console.error(e);
                }
            }
            if (localBookings) {
                try {
                    const parsedLocal = JSON.parse(localBookings);
                    parsedLocal.forEach(b => {
                        if (!combinedBookings.some(x => x.ref_id === b.ref_id)) {
                            combinedBookings.unshift(b);
                        }
                    });
                } catch (e) {
                    console.error(e);
                }
            }
            bookingsList = combinedBookings;
            renderBookingsTable(bookingsList);
        }

        function renderBookingsTable(bookings) {
            const tbody = document.getElementById("bookings-table-body");
            if (!tbody) return;
            
            // Calculate and update stats dynamically
            const statTotal = document.getElementById("stat-total");
            const statPending = document.getElementById("stat-pending");
            const statConfirmed = document.getElementById("stat-confirmed");
            const statCancelled = document.getElementById("stat-cancelled");
            if (statTotal) statTotal.innerText = bookingsList.length;
            if (statPending) statPending.innerText = bookingsList.filter(b => b.status === "Pending").length;
            if (statConfirmed) statConfirmed.innerText = bookingsList.filter(b => b.status === "Confirmed").length;
            if (statCancelled) statCancelled.innerText = bookingsList.filter(b => b.status === "Cancelled").length;
            
            if (bookings.length === 0) {
                tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;">No bookings found.</td></tr>`;
                return;
            }
            
            tbody.innerHTML = bookings.map(b => `
                <tr id="row-${b.ref_id}">
                    <td style="font-weight:600; color:var(--rose);">${b.ref_id}</td>
                    <td>${escapeHtml(b.name)}</td>
                    <td>${escapeHtml(b.phone)}</td>
                    <td>${escapeHtml(b.event_type)}</td>
                    <td>${b.event_date}</td>
                    <td>${escapeHtml(b.location)}</td>
                    <td>
                        <select onchange="updateBookingStatus('${b.ref_id}', this.value)" class="status-badge status-${b.status.toLowerCase()}" style="border:none; cursor:pointer; outline:none; font-family:var(--font-body); padding: 5px 8px;">
                            <option value="Pending" ${b.status === "Pending" ? "selected" : ""}>Pending</option>
                            <option value="Confirmed" ${b.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
                            <option value="Completed" ${b.status === "Completed" ? "selected" : ""}>Completed</option>
                            <option value="Cancelled" ${b.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                        </select>
                    </td>
                    <td>${b.created_at}</td>
                    <td class="admin-actions">
                        <button onclick="viewCustomerDetails('${b.ref_id}')" class="btn-view" title="View Details"><i class="fa-solid fa-eye"></i></button>
                        <button onclick="deleteBooking('${b.ref_id}')" class="btn-delete" title="Delete"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `).join("");
        }

        async function fetchContacts() {
            try {
                const response = await fetch("/api/contact", {
                    headers: { "Authorization": `Bearer ${localStorage.getItem("auroraframe_admin_token")}` }
                });
                if (response.ok) {
                    contactsList = await response.json();
                    renderContactsTable(contactsList);
                    localStorage.setItem("auroraframe_contacts_backup", JSON.stringify(contactsList));
                    return;
                }
                if (response.status === 401) {
                    throw new Error("Unauthorized");
                }
            } catch (err) {
                console.warn("Backend fetch failed, falling back to localStorage contacts:", err);
            }
            
            // Fallback to localStorage contacts
            const localContacts = localStorage.getItem("auroraframe_contacts");
            const backupContacts = localStorage.getItem("auroraframe_contacts_backup");
            let combinedContacts = [];
            
            if (backupContacts) {
                try {
                    combinedContacts = JSON.parse(backupContacts);
                } catch (e) {
                    console.error(e);
                }
            }
            if (localContacts) {
                try {
                    const parsedLocal = JSON.parse(localContacts);
                    parsedLocal.forEach(c => {
                        if (!combinedContacts.some(x => x.id === c.id)) {
                            combinedContacts.unshift(c);
                        }
                    });
                } catch (e) {
                    console.error(e);
                }
            }
            contactsList = combinedContacts;
            renderContactsTable(contactsList);
        }

        function renderContactsTable(contacts) {
            const tbody = document.getElementById("contacts-table-body");
            if (!tbody) return;
            
            if (contacts.length === 0) {
                tbody.innerHTML = `<tr><td colspan="8" class="empty-state"><i class="fa-solid fa-inbox"></i>No messages found.</td></tr>`;
                return;
            }
            
            tbody.innerHTML = contacts.map(c => `
                <tr id="row-contact-${c.id}">
                    <td style="font-weight:600; color:var(--purple-light);">MSG-${c.id}</td>
                    <td>${escapeHtml(c.name)}</td>
                    <td>${escapeHtml(c.email)}</td>
                    <td>${escapeHtml(c.phone || 'N/A')}</td>
                    <td>${escapeHtml(c.subject)}</td>
                    <td style="max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(c.message)}">${escapeHtml(c.message)}</td>
                    <td>${c.created_at}</td>
                    <td class="admin-actions">
                        <button onclick="viewContactDetails(${c.id})" class="btn-view" title="View Message"><i class="fa-solid fa-eye"></i></button>
                        <button onclick="deleteContact(${c.id})" class="btn-delete" title="Delete"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `).join("");
        }

        function filterRecords() {
            const activeTabBtn = document.querySelector(".tab-btn.active");
            const activeTab = activeTabBtn ? activeTabBtn.getAttribute("data-tab") : "bookings";
            const query = searchInput ? searchInput.value.toLowerCase() : "";
            
            if (activeTab === "bookings") {
                const status = statusFilter ? statusFilter.value : "All";
                const filtered = bookingsList.filter(b => {
                    const matchesSearch = b.name.toLowerCase().includes(query) || 
                                         b.ref_id.toLowerCase().includes(query) ||
                                         b.phone.toLowerCase().includes(query) || 
                                         b.location.toLowerCase().includes(query) ||
                                         b.event_type.toLowerCase().includes(query);
                    const matchesStatus = status === "All" || b.status === status;
                    return matchesSearch && matchesStatus;
                });
                renderBookingsTable(filtered);
            } else if (activeTab === "contacts") {
                const filtered = contactsList.filter(c => {
                    return c.name.toLowerCase().includes(query) || 
                           c.email.toLowerCase().includes(query) ||
                           (c.phone && c.phone.toLowerCase().includes(query)) || 
                           c.subject.toLowerCase().includes(query) ||
                           c.message.toLowerCase().includes(query);
                });
                renderContactsTable(filtered);
            }
        }

        const exportBtn = document.getElementById("admin-export-csv");
        if (exportBtn) {
            exportBtn.addEventListener("click", () => {
                const activeTabBtn = document.querySelector(".tab-btn.active");
                const activeTab = activeTabBtn ? activeTabBtn.getAttribute("data-tab") : "bookings";
                
                if (activeTab === "bookings") {
                    if (bookingsList.length === 0) {
                        alert("No bookings to export.");
                        return;
                    }
                    
                    let csvContent = "data:text/csv;charset=utf-8,";
                    csvContent += "Reference ID,Client Name,Phone,Email,Event Type,Event Date,Location,Package,Guests,Special Requirements,Status,Created At\n";
                    
                    bookingsList.forEach(b => {
                        const row = [
                            b.ref_id,
                            `"${b.name.replace(/"/g, '""')}"`,
                            b.phone,
                            b.email,
                            b.event_type,
                            b.event_date,
                            `"${b.location.replace(/"/g, '""')}"`,
                            `"${b.package.replace(/"/g, '""')}"`,
                            b.guests,
                            `"${(b.requirements || "").replace(/"/g, '""')}"`,
                            b.status,
                            b.created_at
                        ].join(",");
                        csvContent += row + "\n";
                    });
                    
                    const encodedUri = encodeURI(csvContent);
                    const link = document.createElement("a");
                    link.setAttribute("href", encodedUri);
                    link.setAttribute("download", `auroraframe_bookings_${new Date().toISOString().slice(0,10)}.csv`);
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                } else if (activeTab === "contacts") {
                    if (contactsList.length === 0) {
                        alert("No contact messages to export.");
                        return;
                    }
                    
                    let csvContent = "data:text/csv;charset=utf-8,";
                    csvContent += "ID,Name,Email,Phone,Subject,Message,Created At\n";
                    
                    contactsList.forEach(c => {
                        const row = [
                            `MSG-${c.id}`,
                            `"${c.name.replace(/"/g, '""')}"`,
                            c.email,
                            c.phone || "N/A",
                            `"${c.subject.replace(/"/g, '""')}"`,
                            `"${c.message.replace(/"/g, '""')}"`,
                            c.created_at
                        ].join(",");
                        csvContent += row + "\n";
                    });
                    
                    const encodedUri = encodeURI(csvContent);
                    const link = document.createElement("a");
                    link.setAttribute("href", encodedUri);
                    link.setAttribute("download", `auroraframe_contacts_${new Date().toISOString().slice(0,10)}.csv`);
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                } else {
                    alert("Export not available for this tab.");
                }
            });
        }

        async function fetchEmailLogs() {
            // Email logs are now handled via SMTP. We can clear this tab.
            const listContainer = document.getElementById("email-logs-list");
            const bodyContainer = document.getElementById("email-logs-body");
            if (listContainer && bodyContainer) {
                listContainer.innerHTML = `<div style="padding:20px; text-align:center; color:var(--text-muted);">Real SMTP emails are now active. Mock logs are disabled.</div>`;
                bodyContainer.innerHTML = `<pre>Check your real inbox for emails.</pre>`;
            }
        }

        window.updateBookingStatus = async (refId, status) => {
            try {
                const response = await fetch(`/api/bookings/${refId}`, {
                    method: "PUT",
                    headers: { 
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${localStorage.getItem("auroraframe_admin_token")}`
                    },
                    body: JSON.stringify({ status })
                });
                
                const result = await response.json();
                if (result.success) {
                    const select = document.querySelector(`#row-${refId} select`);
                    if (select) {
                        select.className = `status-badge status-${status.toLowerCase()}`;
                    }
                    const booking = bookingsList.find(b => b.ref_id === refId);
                    if (booking) booking.status = status;
                    showToast(`Status updated to ${status}`, "success");
                    return;
                }
            } catch (err) {
                console.warn("Backend status update failed, trying localStorage:", err);
            }
            
            const booking = bookingsList.find(b => b.ref_id === refId);
            if (booking) {
                booking.status = status;
                
                let localBookings = localStorage.getItem("auroraframe_bookings");
                if (localBookings) {
                    try {
                        let parsed = JSON.parse(localBookings);
                        let found = parsed.find(b => b.ref_id === refId);
                        if (found) {
                            found.status = status;
                            localStorage.setItem("auroraframe_bookings", JSON.stringify(parsed));
                        }
                    } catch (e) {
                        console.error(e);
                    }
                }
                
                let backupBookings = localStorage.getItem("auroraframe_bookings_backup");
                if (backupBookings) {
                    try {
                        let parsed = JSON.parse(backupBookings);
                        let found = parsed.find(b => b.ref_id === refId);
                        if (found) {
                            found.status = status;
                            localStorage.setItem("auroraframe_bookings_backup", JSON.stringify(parsed));
                        }
                    } catch (e) {
                        console.error(e);
                    }
                }
                
                const select = document.querySelector(`#row-${refId} select`);
                if (select) {
                    select.className = `status-badge status-${status.toLowerCase()}`;
                }
                showToast(`Status updated to ${status} (Local)`, "success");
            } else {
                showToast("Booking not found.", "error");
            }
        };

        window.deleteBooking = async (refId) => {
            if (!confirm(`Are you sure you want to delete booking ${refId}?`)) return;
            
            try {
                const response = await fetch(`/api/bookings/${refId}`, {
                    method: "DELETE",
                    headers: { "Authorization": `Bearer ${localStorage.getItem("auroraframe_admin_token")}` }
                });
                
                const result = await response.json();
                if (result.success) {
                    const row = document.getElementById(`row-${refId}`);
                    if (row) row.remove();
                    bookingsList = bookingsList.filter(b => b.ref_id !== refId);
                    showToast("Booking deleted successfully", "success");
                    return;
                }
            } catch (err) {
                console.warn("Backend delete failed, trying localStorage:", err);
            }
            
            bookingsList = bookingsList.filter(b => b.ref_id !== refId);
            
            let localBookings = localStorage.getItem("auroraframe_bookings");
            if (localBookings) {
                try {
                    let parsed = JSON.parse(localBookings);
                    parsed = parsed.filter(b => b.ref_id !== refId);
                    localStorage.setItem("auroraframe_bookings", JSON.stringify(parsed));
                } catch (e) {
                    console.error(e);
                }
            }
            
            let backupBookings = localStorage.getItem("auroraframe_bookings_backup");
            if (backupBookings) {
                try {
                    let parsed = JSON.parse(backupBookings);
                    parsed = parsed.filter(b => b.ref_id !== refId);
                    localStorage.setItem("auroraframe_bookings_backup", JSON.stringify(parsed));
                } catch (e) {
                    console.error(e);
                }
            }
            
            const row = document.getElementById(`row-${refId}`);
            if (row) row.remove();
            showToast("Booking deleted (Local)", "success");
        };

        window.viewCustomerDetails = (refId) => {
            const booking = bookingsList.find(b => b.ref_id === refId);
            if (!booking) return;
            
            const modal = document.getElementById("details-modal");
            const title = document.getElementById("details-modal-title");
            const content = document.getElementById("details-modal-content");
            
            if (modal && title && content) {
                title.innerHTML = `<i class="fa-solid fa-calendar-check" style="color:var(--rose); margin-right:10px;"></i>Booking Specifications`;
                content.innerHTML = `
                    <div style="display:grid; grid-template-columns:140px 1fr; gap:12px 15px; font-size:0.95rem;">
                        <div style="font-weight:600; color:var(--text-muted);">Reference ID:</div>
                        <div style="font-weight:600; color:var(--rose);">${booking.ref_id}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Client Name:</div>
                        <div>${escapeHtml(booking.name)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Phone Number:</div>
                        <div>${escapeHtml(booking.phone)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Email Address:</div>
                        <div>${escapeHtml(booking.email)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Event Type:</div>
                        <div>${escapeHtml(booking.event_type)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Event Date:</div>
                        <div>${booking.event_date}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Location:</div>
                        <div>${escapeHtml(booking.location)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Package:</div>
                        <div>${escapeHtml(booking.package)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Guests:</div>
                        <div>${booking.guests || 'Not Specified'}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Booking Date:</div>
                        <div>${booking.created_at}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted); grid-column:span 2; margin-top:10px; border-top:1px solid rgba(255,255,255,0.08); padding-top:10px;">Special Requirements:</div>
                        <div style="grid-column:span 2; background:rgba(255,255,255,0.02); padding:15px; border-radius:8px; border:1px solid rgba(255,255,255,0.08);">${escapeHtml(booking.requirements) || 'None'}</div>
                    </div>
                `;
                modal.style.display = "flex";
            } else {
                alert(`Booking Reference: ${booking.ref_id}\nClient Name: ${booking.name}\nPhone: ${booking.phone}\nEvent Type: ${booking.event_type}\nDate: ${booking.event_date}`);
            }
        };

        window.viewContactDetails = (id) => {
            const msg = contactsList.find(c => c.id === id);
            if (!msg) return;
            
            const modal = document.getElementById("details-modal");
            const title = document.getElementById("details-modal-title");
            const content = document.getElementById("details-modal-content");
            
            if (modal && title && content) {
                title.innerHTML = `<i class="fa-solid fa-envelope-open-text" style="color:var(--rose); margin-right:10px;"></i>Contact Message`;
                content.innerHTML = `
                    <div style="display:grid; grid-template-columns:140px 1fr; gap:12px 15px; font-size:0.95rem;">
                        <div style="font-weight:600; color:var(--text-muted);">Message ID:</div>
                        <div style="font-weight:600; color:var(--rose);">MSG-${msg.id}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Sender Name:</div>
                        <div>${escapeHtml(msg.name)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Email Address:</div>
                        <div>${escapeHtml(msg.email)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Phone Number:</div>
                        <div>${escapeHtml(msg.phone || 'N/A')}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Subject:</div>
                        <div>${escapeHtml(msg.subject)}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted);">Submitted At:</div>
                        <div>${msg.created_at}</div>
                        
                        <div style="font-weight:600; color:var(--text-muted); grid-column:span 2; margin-top:10px; border-top:1px solid rgba(255,255,255,0.08); padding-top:10px;">Message Body:</div>
                        <div style="grid-column:span 2; background:rgba(255,255,255,0.02); padding:15px; border-radius:8px; border:1px solid rgba(255,255,255,0.08);">${escapeHtml(msg.message)}</div>
                    </div>
                `;
                modal.style.display = "flex";
            } else {
                alert(`Sender: ${msg.name}\nEmail: ${msg.email}\nSubject: ${msg.subject}\nMessage: ${msg.message}`);
            }
        };

        window.deleteContact = async (id) => {
            if (!confirm(`Are you sure you want to delete message MSG-${id}?`)) return;
            
            try {
                const response = await fetch(`/api/contact/${id}`, {
                    method: "DELETE",
                    headers: { "Authorization": `Bearer ${localStorage.getItem("auroraframe_admin_token")}` }
                });
                
                const result = await response.json();
                if (result.success) {
                    const row = document.getElementById(`row-contact-${id}`);
                    if (row) row.remove();
                    contactsList = contactsList.filter(c => c.id !== id);
                    showToast("Contact deleted successfully", "success");
                    return;
                }
            } catch (err) {
                console.warn("Backend delete contact failed, trying localStorage:", err);
            }
            
            contactsList = contactsList.filter(c => c.id !== id);
            
            let localContacts = localStorage.getItem("auroraframe_contacts");
            if (localContacts) {
                try {
                    let parsed = JSON.parse(localContacts);
                    parsed = parsed.filter(c => c.id !== id);
                    localStorage.setItem("auroraframe_contacts", JSON.stringify(parsed));
                } catch (e) {
                    console.error(e);
                }
            }
            
            let backupContacts = localStorage.getItem("auroraframe_contacts_backup");
            if (backupContacts) {
                try {
                    let parsed = JSON.parse(backupContacts);
                    parsed = parsed.filter(c => c.id !== id);
                    localStorage.setItem("auroraframe_contacts_backup", JSON.stringify(parsed));
                } catch (e) {
                    console.error(e);
                }
            }
            
            const row = document.getElementById(`row-contact-${id}`);
            if (row) row.remove();
            showToast("Contact deleted (Local)", "success");
        };

        const detailsModal = document.getElementById("details-modal");
        const closeDetailsBtn = document.getElementById("close-details-modal");
        if (closeDetailsBtn && detailsModal) {
            closeDetailsBtn.addEventListener("click", () => {
                detailsModal.style.display = "none";
            });
            detailsModal.addEventListener("click", (e) => {
                if (e.target === detailsModal) {
                    detailsModal.style.display = "none";
                }
            });
        }
    }

    // Floating WhatsApp Button Injection
    const waButton = document.createElement("a");
    waButton.href = "https://wa.me/917660087770?text=" + encodeURIComponent("Hello AuroraFrame Studios, I would like to know more about your photography services.");
    waButton.target = "_blank";
    waButton.className = "floating-wa-btn";
    waButton.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
    document.body.appendChild(waButton);
});

function showToast(message, type="success") {
    let toast = document.getElementById("dynamic-toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "dynamic-toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-xmark'}" style="color: ${type === 'success' ? 'var(--rose)' : '#ef4444'};"></i><span>${escapeHtml(message)}</span>`;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 4000);
}

function escapeHtml(str) {
    if (!str) return "";
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

