/* ==========================================================================
   Murali R. — Editable Portfolio Content Data Store
   --------------------------------------------------------------------------
   Contains ONLY Murali's actual projects across PyOlliv and Clar Technologies,
   plus verified Behance, LinkedIn, and Email contact links.

   To swap any illustrative placeholder mockup for a real redacted screenshot:
   1. Save the image inside `assets/` (e.g., `assets/pms-real.png`).
   2. Set `thumbnail: "assets/pms-real.png"` and `isPlaceholderImage: false`.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  showDraftHints: true,

  profile: {
    brandMark: "MURALI R.",
    fullName: "Murali R.",
    location: "Erode, Tamil Nadu, India",
    availability: "Open to Product Design & UI/UX roles",
    experienceApprox: "Approx. 2 years",

    hero: {
      wordmark: "Murali R.",
      introParts: [
        { text: "UI/UX Designer", hl: true },
        { text: " creating meaningful digital experiences across ", hl: false },
        { text: "AI", hl: true },
        { text: ", ", hl: false },
        { text: "SaaS", hl: true },
        { text: ", ", hl: false },
        { text: "travel", hl: true },
        { text: " and ", hl: false },
        { text: "property management", hl: true },
        { text: ".", hl: false }
      ],
      supporting:
        "I turn complex product requirements and workflows into clear, intuitive and useful digital experiences.",
      ctaLabel: "Explore Selected Work"
    },

    missionStatement:
      "I’m a UI/UX Designer dedicated to turning complex product requirements into clear, intuitive digital experiences that balance user needs, product functionality and business goals.",

    vennLabels: ["Product Thinking", "User Experience", "AI Experiences"],

    marqueePhrases: [
      "Product Thinking",
      "User Experience",
      "Creative Problem Solving",
      "AI Experiences",
      "Digital Products",
      "Simplicity",
      "Innovation"
    ],

    aboutParagraphs: [
      "I’m Murali, a UI/UX Designer with around two years of experience working on web-based products across AI, healthcare, travel booking, HR management and property management.",
      "I enjoy understanding complex requirements, simplifying workflows and translating ideas into meaningful digital experiences.",
      "My focus is on creating intuitive interfaces that balance user needs, product functionality and business goals. I’m continuously exploring AI-powered experiences and strengthening my product design skills."
    ],

    // Verified real contact & social links
    contact: {
      email: "muralitharanramasamy2@gmail.com",
      emailIsPlaceholder: false,
      linkedin: {
        label: "LinkedIn",
        handle: "linkedin.com/in/muralitharan-r-477837295",
        url: "https://www.linkedin.com/in/muralitharan-r-477837295",
        isPlaceholder: false
      },
      behance: {
        label: "Behance",
        handle: "behance.net/muralitharanr",
        url: "https://www.behance.net/muralitharanr",
        isPlaceholder: false
      },
      resume: {
        label: "Resume",
        fileLabel: "Muralitharan Ramasamy — ATS Resume PDF",
        url: "assets/Murali-R-Resume-Placeholder.html",
        atsPdfUrl: "assets/Muralitharan-Ramasamy-Resume-ATS.pdf",
        isPlaceholder: false
      }
    }
  },

  capabilities: [
    "UI/UX Design",
    "Product Design",
    "SaaS Dashboard Design",
    "User Flows & Wireframing",
    "High-Fidelity UI",
    "Interactive Prototyping",
    "Responsive Web Design",
    "AI Product Experiences"
  ],

  industries: [
    "Artificial Intelligence",
    "Hospitality Technology",
    "Travel Technology",
    "Healthcare",
    "Enterprise Software",
    "HR Technology"
  ],

  // Verified employment history — current company first (reverse chronological)
  experience: [
    {
      index: "01",
      company: "PyOlliv",
      role: "UI/UX Designer",
      duration: "December 2025 – Present",
      dateRange: "December 2025 – Present",
      logo: "assets/logo-pyolliv.png",
      logoAlt: "PyOlliv logo",
      accent: "#6EE7B7",
      typeLabel: "CURRENT · FULL-TIME",
      needsConfirm: false,
      projectsList: [
        "Property Management System (PMS)",
        "Bus Booking Web Application",
        "Flight Booking Web Application",
        "HR Management System",
        "Booking Control",
        "Admin Panel",
        "Corporate Management"
      ],
      projects:
        "Property Management System (PMS), Bus Booking Web Application, Flight Booking Web Application, HR Management System, Booking Control, Admin Panel, Corporate Management."
    },
    {
      index: "02",
      company: "Tectra Technologies",
      role: "UI/UX Designer",
      duration: "August 2025 – November 2025",
      dateRange: "August 2025 – November 2025",
      logo: "assets/logo-tectra.jpg",
      logoAlt: "Tectra Technologies logo",
      accent: "#D4D4D8",
      typeLabel: "FULL-TIME",
      needsConfirm: false,
      projectsList: [
        "CarbonLab Systems",
        "Mothrly"
      ],
      projects: "CarbonLab Systems, Mothrly."
    },
    {
      index: "03",
      company: "Clar Technologies",
      role: "UI/UX Designer",
      duration: "October 2024 – August 2025",
      dateRange: "October 2024 – August 2025",
      logo: "assets/logo-clear.jpg",
      logoAlt: "Clar Technologies logo",
      accent: "#E12D39",
      typeLabel: "FULL-TIME",
      needsConfirm: false,
      projectsList: [
        "AI Annotation Tool Redesign",
        "AI Healthcare Platform"
      ],
      projects: "AI Annotation Tool Redesign, AI Healthcare Platform."
    }
  ],

  education: [
    {
      period: "Completed April 2023",
      title: "B.E. Computer Science and Engineering",
      institution: "Excel Engineering College, Tamil Nadu",
      detail: "CGPA 7.0 / 10"
    },
    {
      period: "September 2023 — February 2024",
      title: "UI/UX Design Course",
      institution: "Fortune Innovative, Perundurai",
      detail: "Foundations of UI/UX workflows and tools"
    }
  ],

  skills: [
    {
      index: "01",
      category: "Design Tools",
      subtitle: "Primary Tools",
      tone: "gold",
      items: ["Figma", "Adobe XD", "Canva"]
    },
    {
      index: "02",
      category: "UI Design",
      subtitle: "Core Skills",
      tone: "champagne",
      items: [
        "High-Fidelity UI Design",
        "Visual Hierarchy",
        "Layout Design",
        "Typography",
        "Responsive Design",
        "Design Systems"
      ]
    },
    {
      index: "03",
      category: "UX Design",
      subtitle: "UX Fundamentals",
      tone: "warm",
      items: [
        "Wireframing",
        "User Flows",
        "User Journey Mapping",
        "Prototyping",
        "Information Architecture",
        "Interaction Design"
      ]
    },
    {
      index: "04",
      category: "Product Design",
      subtitle: "Product Thinking",
      tone: "ivory",
      items: [
        "SaaS Interfaces",
        "Dashboard Design",
        "Booking Flows",
        "Operational Workflows",
        "Edge-Case Thinking",
        "User-Centred Problem Solving"
      ]
    },
    {
      index: "05",
      category: "AI-Powered Design & Tools",
      subtitle: "AI-Assisted Workflow",
      tone: "amber",
      items: [
        "ChatGPT",
        "Claude",
        "Gemini",
        "Figma AI",
        "AI-Assisted UX Ideation",
        "Prompt Engineering",
        "AI-Powered Research",
        "Design Workflow Automation"
      ]
    },
    {
      index: "06",
      category: "Vibe Coding & AI Development Tools",
      subtitle: "Exploring & Building",
      tone: "exploring",
      items: [
        "AI-Assisted App Building",
        "Vibe Coding",
        "Prompt-Based Development",
        "AI-Generated UI Prototyping",
        "Design-to-Code Exploration"
      ]
    }
  ],

  // ONLY Murali's real projects across PyOlliv & Clar Technologies (01–07)
  // Layout rhythm: 2 + 1 (panoramic) + 2 + 1 (panoramic) + 1 (centered closing card)
  projects: [
    {
      slug: "pms",
      index: "01",
      title: "Property Management System (PMS)",
      company: "PyOlliv",
      domain: "Hospitality Technology",
      category: "Hospitality SaaS",
      platform: "Web application",
      depth: "Full case study",
      role: "UI/UX Designer",
      ownership: "Contributed / Confirm scope",
      layout: "standard",
      filters: ["SaaS", "Enterprise"],
      pills: ["PyOlliv", "Hospitality SaaS"],
      mockupType: "pms",
      thumbnail: "assets/thumb-pms-square.jpg",
      thumbnailAlt: "3D stylized diorama representing Property Management System (PMS)",
      isPlaceholderImage: true,
      summary:
        "Modern hotel management dashboard supporting bookings, room availability, guest management, housekeeping, folios and day-end operations.",
      draftNote:
        "The preview below is an illustrative placeholder UI mockup. Replace with approved redacted PMS screenshots and confirm exact ownership and whether earlier module/feature figures (22 live modules / 16+ features) remain accurate before publishing.",
      overview:
        "A web-based Property Management System designed to support day-to-day hotel operations through connected workflows for bookings, room operations, guest management, payments, housekeeping and financial activities.",
      modulesIntro:
        "Booking Control, room status, room blocking, payments/folio, housekeeping, reports and day-end operations are connected modules within Property Management System (PMS).",
      modules: [
        "Booking Management and Booking Control",
        "Room Status, Room Blocking and Availability",
        "Guest Details and Booking Modification",
        "Payment, Advance Collection, Refund and Folio",
        "Housekeeping and operational services",
        "Finance, Reports and Day-End Management",
        "Corporate Management and Admin workflows"
      ],
      challenges: [
        { challenge: "Multiple rooms in one booking can have different states.", decision: "Make room-level states visible instead of relying only on a single booking status. Example: “2 In-House · 1 Pending · 2 Checked-Out”." },
        { challenge: "Users need to cancel only selected rooms.", decision: "Make the selected room and cancellation quantity explicit; show clear copy such as “3 Deluxe rooms; cancel 1”." },
        { challenge: "An assigned room cannot be cancelled until it is unassigned.", decision: "Reflect the dependency in the flow and explain the required next action clearly." },
        { challenge: "Partial payments, pending amounts and complimentary amounts create confusion.", decision: "Separate total, collected, pending and complimentary amounts; make the adjustment logic understandable." },
        { challenge: "OTA deductions need a clear calculation.", decision: "Show a transparent breakdown: total amount minus OTA payable amount equals OTA deduction. Validate values before publishing." },
        { challenge: "Refunds can involve pending balances and paid amounts.", decision: "Present the adjustment sequence clearly; distinguish reducing pending amounts from refunding collected money." },
        { challenge: "Day-end audit has sequential dependencies.", decision: "Represent the steps in order: Pending Reservation → Release Reservation → Room Status → Unsettled Folios → Nightly Charge → Create New Day → Final Closure." },
        { challenge: "Cash reconciliation can show a shortage or excess.", decision: "Show opening balance, additions, sales, expenses, expected cash, counted cash and difference in a structured summary." }
      ],
      dayEndSteps: ["Pending Reservation", "Release Reservation", "Room Status", "Unsettled Folios", "Nightly Charge", "Create New Day", "Final Closure"],
      sections: [
        { label: "Problem Statement", body: ["Hotel teams juggle interconnected reservations, room assignments, folios, housekeeping, and day-end closure rules where ambiguous statuses create friction. [TO CONFIRM: Detail the exact user roles and operational pain points you observed.]"] },
        { label: "My Role & Approach", body: ["[TO CONFIRM: Specify the exact modules, wireframes, user flows, UI screens, and prototypes you personally handled—documenting only steps actually performed.]"] },
        { label: "Wireframes & Final UI", screenSlots: [{ title: "User Flow / Wireframe Slot", desc: "Replace with actual redacted workflow diagram or wireframe." }, { title: "Final UI Screenshot Slot", desc: "Replace with approved redacted PMS interface screen." }] },
        { label: "Outcomes & Learnings", body: ["[TO CONFIRM: Add verified feedback, implementation status, or qualitative learnings without inventing metrics.]"] }
      ]
    },

    {
      slug: "ai-annotation",
      index: "02",
      title: "AI Annotation Tool Redesign",
      subtitle: "UI Design · Product Understanding · Visual Exploration · Design System",
      company: "Clar Technologies",
      domain: "Artificial Intelligence",
      category: "AI Product Redesign",
      platform: "Web Application",
      depth: "Full case study",
      role: "UI/UX Designer",
      ownership: "UI Design, Visual Exploration & Interface Redesign",
      layout: "standard",
      filters: ["AI", "SaaS"],
      pills: ["Clar Tech", "AI Tool"],
      mockupType: "ai-annotation",
      thumbnail: "assets/thumb-ai-annotation.jpg",
      thumbnailAlt: "3D stylized diorama representing AI Annotation Tool Redesign",
      isPlaceholderImage: true,
      verifiedContent: true,
      summary:
        "Early-career product design work at Clar Technologies—understanding an existing AI annotation tool, exploring four visual directions, and applying the client's purple-and-black choice.",
      overview:
        "UI Design · Product Understanding · Visual Exploration · Design System",
      contextParagraphs: [
        "The AI Annotation Tool was an ongoing product development project when I joined the team as a UI/UX Designer.",
        "The development team had already spent approximately four to five months building the initial version of the product. At that stage, the product was partially developed, but the interface primarily consisted of basic visual elements rather than a structured and consistent UI experience.",
        "My responsibility was to understand the existing product, collaborate with the development team, and contribute to improving the user interface through a more organised visual direction.",
        "As this was one of my early professional design projects, it also gave me an opportunity to apply my UI/UX knowledge in a real product development environment."
      ],
      understandingParagraphs: [
        "Before starting the UI design, I worked closely with the developer team to understand the product's purpose, existing functionality, and overall workflow.",
        "The developers explained how the application worked and introduced me to two competitor and reference platforms:",
        "At that time, I was not familiar with these annotation tools or their workflows. To build my understanding, I explored both platforms through YouTube tutorials and available product demonstrations.",
        "This helped me learn how annotation tools are used, understand their general interface patterns, and become more familiar with the product domain.",
        "I also received guidance from the development team and my manager throughout this learning and design process.",
        "Once I had a better understanding of the product and its workflow, I started working on the UI screens."
      ],
      referenceTools: ["Label Studio", "CVAT"],
      explorationParagraphs: [
        "One of the initial challenges was that the client had not provided a defined colour palette or visual direction for the product.",
        "Rather than choosing a single visual style immediately, I explored multiple possibilities.",
        "I created four different visual directions using three to four colour palettes, with variations in the overall interface appearance and styling.",
        "The purpose was to give the client different visual options and help them identify a direction that matched their expectations for the product."
      ],
      directions: [
        { label: "Direction 01", desc: "Upload original concept screenshot here — visual variation created for client review." },
        { label: "Direction 02", desc: "Upload original concept screenshot here — visual variation created for client review." },
        { label: "Direction 03", desc: "Upload original concept screenshot here — visual variation created for client review." },
        { label: "Direction 04", desc: "Upload original concept screenshot here — visual variation created for client review." }
      ],
      selectedChoiceParagraphs: [
        "I presented the four visual directions to the client for review.",
        "After evaluating the options, the client selected the purple and black colour combination.",
        "The client appreciated the selected visual direction, which gave us a clear foundation for the remaining interface designs.",
        "Based on this feedback, I continued designing the other screens using the approved colour combination and maintaining a consistent visual approach across the product.",
        "This process helped establish a visual direction that was aligned with the client's preferences."
      ],
      progressParagraphs: [
        "Following the client's approval of the visual direction, I continued working on the remaining UI screens.",
        "During the first phase, approximately 70% of the overall project scope was completed.",
        "The project progressed through the initial design and development stages. However, further progress was eventually paused due to client-side funding constraints.",
        "Although the project did not proceed as originally expected, the experience gave me valuable exposure to working on an existing product, understanding technical workflows, and collaborating with developers and stakeholders."
      ],
      contributions: [
        "Understood the existing product and its development workflow through discussions with developers.",
        "Explored Label Studio and CVAT to gain familiarity with annotation product interfaces.",
        "Researched annotation workflows through product demonstrations and tutorials.",
        "Collaborated with the development team and manager to understand product requirements.",
        "Explored multiple visual directions for the application.",
        "Created four different UI visual concepts for client review.",
        "Presented colour and visual style options to the client.",
        "Incorporated the client's preferred purple and black colour combination.",
        "Designed the remaining application screens using the approved visual direction.",
        "Maintained visual consistency across the designed interfaces."
      ],
      learnings: [
        {
          num: "01",
          title: "Understanding the product before designing",
          text: "I learned the importance of understanding an application's purpose, functionality, and workflow before starting the interface design process."
        },
        {
          num: "02",
          title: "Learning unfamiliar product domains",
          text: "Exploring Label Studio and CVAT helped me become familiar with annotation tools and understand a product domain that was new to me."
        },
        {
          num: "03",
          title: "Visual exploration creates better design direction",
          text: "Creating four different visual concepts taught me how to explore multiple design possibilities instead of committing to the first idea."
        },
        {
          num: "04",
          title: "Client feedback shapes visual decisions",
          text: "Presenting different design directions helped the client communicate their preferences and provided a clear direction for the remaining screens."
        },
        {
          num: "05",
          title: "Collaboration improves product understanding",
          text: "Working with developers and receiving guidance from my manager helped me understand technical requirements and connect design decisions with product functionality."
        }
      ],
      finalTakeaways: [
        "This project gave me my first meaningful experience of contributing to an existing AI product. It helped me move beyond the design concepts I had learned during my training and understand how to approach real product interfaces, explore visual directions, collaborate with a development team, and respond to client feedback.",
        "One of my biggest takeaways was learning that good UI design starts with understanding the product and its users, not just choosing colours and creating screens."
      ]
    },

    {
      slug: "bus-booking",
      index: "03",
      title: "Bus Booking Web Application",
      subtitle: "UI Design · Competitor Research · Information Architecture · API-Based UI Adaptation",
      company: "PyOlliv",
      domain: "Travel Technology",
      category: "Travel Booking UX",
      platform: "Web Application",
      depth: "Full case study",
      role: "UI Designer",
      ownership: "UI Design, Competitor Research & Information Architecture",
      liveUrl: "https://www.pyolliv.com/bus",
      liveLabel: "View Live Project",
      layout: "panoramic",
      filters: ["Travel", "SaaS"],
      pills: ["PyOlliv", "Travel Tech"],
      mockupType: "bus-booking",
      thumbnail: "assets/thumb-bus-booking.jpg",
      thumbnailAlt: "3D stylized panoramic diorama representing Bus Booking Web Application",
      isPlaceholderImage: true,
      verifiedContent: true,
      summary:
        "A travel booking web platform where I led competitor research, Information Architecture, and UI design—later adapting screens to real third-party API constraints.",
      overview:
        "UI Design · Competitor Research · Information Architecture · API-Based UI Adaptation",
      competitors: ["RedBus", "AbhiBus", "MakeMyTrip"],
      liveHighlights: [
        "Sticky multi-product navigation highlighting the Bus section alongside other PyOlliv travel services",
        "Bus search card with From/To city inputs, swap action, Travel Date quick picks, and a 'Booking for women' toggle",
        "Promotional offers, Government Bus partner cards, booking guidance steps, and collapsible FAQs visible on the live page"
      ],
      phases: [
        {
          phase: "Phase 01",
          status: "Completed",
          statusType: "done",
          title: "Competitor Research & Initial UI Design",
          paragraphs: [
            "I started by analysing RedBus, AbhiBus, and MakeMyTrip to understand their travel booking experiences and interface patterns.",
            "After the research, I created a simple Information Architecture to establish the application's structure and identify the main sections.",
            "Using this structure, I began designing the UI screens, focusing on creating a clear and organised interface."
          ]
        },
        {
          phase: "Phase 02",
          status: "Completed",
          statusType: "done",
          title: "Adapting the UI to Third-Party API Capabilities",
          paragraphs: [
            "Approximately one week after I started designing the screens, the company integrated a third-party API.",
            "This introduced a new design challenge.",
            "My initial research had helped me identify several possible features and information requirements. However, the integrated API supported a more limited set of functionalities than those considered in my initial designs.",
            "As a result, I had to revisit my existing UI screens and modify the designs to match the actual capabilities and data provided by the API.",
            "I reviewed the available API functionality, adjusted the interface accordingly, and updated the relevant user flows to ensure that the designs aligned with what could actually be implemented.",
            "This experience taught me the importance of balancing initial design concepts with real technical constraints."
          ]
        },
        {
          phase: "Phase 03",
          status: "Planned · Not Started Yet",
          statusType: "planned",
          title: "Planned Enhancements",
          paragraphs: [
            "The first and second phases have been completed. The third phase has not started yet.",
            "This upcoming phase is planned to introduce new and additional features that extend the application's existing capabilities beyond the functionality currently available through the integrated API.",
            "The specific feature requirements and design work for this phase are yet to begin."
          ]
        }
      ],
      contributions: [
        "Conducted competitor research on RedBus, AbhiBus, and MakeMyTrip.",
        "Created the initial Information Architecture.",
        "Designed the initial UI screens based on the defined product structure.",
        "Reviewed the functionality supported by the third-party API.",
        "Adapted the existing UI screens to match API limitations.",
        "Updated the relevant interface designs and user flows.",
        "Worked within the project's timeline and technical constraints."
      ],
      learnings: [
        {
          num: "01",
          title: "Research before designing",
          text: "Competitor research helped me understand existing travel platforms and establish a foundation for the product's interface structure."
        },
        {
          num: "02",
          title: "Information Architecture matters",
          text: "Creating an Information Architecture helped me organise the application's sections and establish a clear direction before designing the screens."
        },
        {
          num: "03",
          title: "Design around technical feasibility",
          text: "The third-party API integration changed the scope of my initial designs. I learned to adapt the UI based on the actual functionality available rather than designing around unsupported features."
        },
        {
          num: "04",
          title: "Adaptability in a startup environment",
          text: "Working with a limited timeline taught me to make practical design decisions and adjust my workflow according to project requirements."
        },
        {
          num: "05",
          title: "Understanding the connection between UI and development",
          text: "I gained a better understanding of how API capabilities and technical limitations influence interface design and user flows."
        }
      ],
      finalTakeaway:
        "This project helped me understand that designing a product is not just about creating an ideal interface. It is also about understanding the technical possibilities, adapting to changing requirements, and delivering a practical user experience that can be implemented.",
      overviewBody: [
        "The Bus Booking Web Application is a travel booking platform designed to provide users with a structured interface for exploring bus travel options and accessing booking-related information.",
        "I worked as a UI Designer on this project, contributing to the initial competitor research, Information Architecture, and user interface design.",
        "The objective was to understand how these platforms organise their interfaces, present travel information, and structure their user experiences.",
        "Based on my research, I created a simple Information Architecture (IA) to define the application's structure and organise its key sections and user flows.",
        "As I was working in a startup environment with a tight project timeline, there was limited time for separate low-fidelity and mid-fidelity design stages. Instead, I used the Information Architecture as the foundation and moved directly into designing the UI screens."
      ]
    },

    {
      slug: "ai-healthcare",
      index: "04",
      title: "AI Healthcare Platform",
      company: "Clar Technologies",
      domain: "Healthcare Technology",
      category: "AI Healthcare SaaS",
      platform: "Web application",
      depth: "Medium case study",
      role: "UI/UX Designer",
      ownership: "Contributed / Confirm scope",
      layout: "standard",
      filters: ["AI", "SaaS"],
      pills: ["Clar Tech", "Healthcare"],
      mockupType: "ai-healthcare",
      thumbnail: "assets/thumb-ai-healthcare.jpg",
      thumbnailAlt: "3D stylized diorama representing AI Healthcare Platform",
      isPlaceholderImage: true,
      summary:
        "Healthcare web dashboard organizing patient information, upcoming appointments and calm medical workflow review states.",
      draftNote:
        "The preview below is an illustrative placeholder UI mockup. Do not invent clinical workflows, patient roles, or AI capabilities—confirm real product purpose and privacy requirements first.",
      overview:
        "A healthcare-focused digital platform involving AI-related product experiences, focused on clear information hierarchy and calm data presentation.",
      sections: [
        { label: "Problem & Product Context", body: ["[TO CONFIRM: Describe the real healthcare problem, user groups, and actual AI functionality.]"] },
        { label: "Role & UX Considerations", body: ["[TO CONFIRM: Detail the exact screens you designed, data hierarchy, empty/loading/error states, and privacy considerations.]"] },
        { label: "UI Screens", screenSlots: [{ title: "Platform Interface Slot", desc: "Replace with approved redacted platform screen." }, { title: "Detail / State View Slot", desc: "Replace with workflow, empty, or detail state." }] },
        { label: "Learnings", body: ["[TO CONFIRM: Share reflections on designing sensitive healthcare interfaces.]"] }
      ]
    },

    {
      slug: "flight-booking",
      index: "05",
      title: "Flight Booking Web Application",
      subtitle: "UI/UX Design · Product Understanding · API-Based Workflow Design · Travel Booking Experience",
      company: "PyOlliv",
      domain: "Travel Technology",
      category: "Travel Booking UX",
      platform: "Web Application",
      depth: "Full case study",
      role: "UI/UX Designer",
      ownership: "UI Design, Booking Flow Design & API-Based UI Adaptation",
      liveUrl: "https://www.pyolliv.com/flight",
      liveLabel: "View Live Project",
      layout: "standard",
      filters: ["Travel", "SaaS"],
      pills: ["PyOlliv", "Travel Tech"],
      mockupType: "flight-booking",
      thumbnail: "assets/thumb-flight-booking.jpg",
      thumbnailAlt: "3D stylized diorama representing Flight Booking Web Application",
      isPlaceholderImage: true,
      verifiedContent: true,
      summary:
        "Complete One-Way flight booking flow at PyOlliv—learning the flight domain via API demo exploration, dynamic add-ons, and segment-wise connecting flight selection.",
      overview:
        "UI/UX Design · Product Understanding · API-Based Workflow Design · Travel Booking Experience",
      overviewBody: [
        "The Flight Booking Web Application is a travel booking platform designed to help users search for flights, explore available options, customise their travel preferences, and complete the booking process.",
        "I worked as a UI/UX Designer on this project, contributing to understanding the flight booking process, designing the user interface, and structuring the booking experience based on third-party API capabilities.",
        "Although I had previous exposure to bus and train booking experiences, flight booking was a completely new domain for me.",
        "I initially had limited knowledge of flight booking processes, including different trip types, flight categories, connecting flights, fare options, and additional travel services.",
        "To understand the domain, I started by exploring the demo website and UI template provided by the third-party API provider that the company had integrated.",
        "This helped me understand the product's functionality, available booking options, and the overall flight booking journey before starting the UI design."
      ],
      domainGroups: [
        { label: "Trip Types", items: ["One-Way Trip", "Round Trip"] },
        { label: "Flight Categories", items: ["Domestic Flights", "International Flights"] },
        { label: "Flight Options", items: ["Direct Flights", "Connecting Flights"] }
      ],
      discoveryBody: [
        "I explored how users search for flights by selecting departure and arrival airports, travel dates, and other search preferences.",
        "I also became familiar with how flight results can be organised using filters and sorting options, helping users narrow down available flights.",
        "Examples of commonly supported options include departure time, arrival time, price, stops, and airlines, depending on API availability.",
        "This initial exploration helped me understand the differences between a basic travel booking experience and the more detailed requirements of flight booking."
      ],
      apiIntro: [
        "The company integrated a third-party flight booking API, which also provided a demo website and template.",
        "Before designing the screens, I explored the available API-supported workflows to understand what information and functionality could be presented in the application.",
        "Rather than designing based only on assumptions, I used the demo experience as a reference to understand the actual booking process and available options."
      ],
      oneWayStages: [
        { num: "01", title: "Flight Search", text: "Users can enter their departure and arrival airports, select a travel date, and search for available flights." },
        { num: "02", title: "Flight Results & Selection", text: "Users explore available flights, compare options by price, departure time, arrival time, and stops, and use available filters and sorting based on API functionality." },
        { num: "03", title: "Flight Details & Fare Selection", text: "Users review their selected flight and available fare details before proceeding with the booking." },
        { num: "04", title: "Additional Services & Travel Preferences", text: "Users customise their journey with seat selection, meal selection, and baggage options—with the total fare updated based on selected services." },
        { num: "05", title: "Connecting Flight: Segment-Wise Selection", text: "Multi-segment journeys separate seat and meal selections per flight leg so users keep preferences organised inside a single booking." },
        { num: "06", title: "Traveller Details & Payment", text: "After selecting the flight and additional services, users enter traveller information and complete the payment process." },
        { num: "07", title: "Booking Confirmation", text: "The final stage presents the booking confirmation after the booking process is completed." }
      ],
      addons: [
        { title: "Seat Selection", text: "Choose preferred seats during the booking process." },
        { title: "Meal Selection", text: "Select meal preferences before proceeding to payment." },
        { title: "Baggage Options", text: "Review baggage selection and additional baggage options." },
        { title: "Updated Total Fare", text: "Total fare updates based on selected additional services so users see costs before proceeding." }
      ],
      segmentSteps: [
        {
          step: "Segment 01",
          title: "Flight Segment 1",
          items: ["Select Flight 1", "Choose preferred seat", "Select meal preference"]
        },
        {
          step: "Segment 02",
          title: "Flight Segment 2",
          items: ["Click Next or select Flight 2 segment", "Choose preferred seat", "Select meal preference"]
        },
        {
          step: "Final Check",
          title: "Review Selections",
          items: ["Review selections for both flight segments", "Confirm preferences before remaining booking steps"]
        }
      ],
      segmentBody: [
        "One of the important design considerations was handling additional service selections for connecting flights. Unlike a direct flight, a connecting journey includes multiple flight segments, and each segment requires separate seat and meal selections.",
        "This approach keeps the selection process organised, helps users understand that preferences must be chosen separately for each connecting flight, and provides a more structured experience inside a single booking."
      ],
      phases: [
        {
          phase: "Phase 01",
          status: "Completed",
          statusType: "done",
          title: "One-Way Flight Booking Flow",
          paragraphs: [
            "Successfully completed the One-Way flight booking flow, covering the journey from flight search and selection through additional services, traveller details, payment, and booking confirmation."
          ]
        },
        {
          phase: "Phase 02",
          status: "Planned · Not Yet Implemented",
          statusType: "planned",
          title: "Planned Enhancements",
          paragraphs: [
            "Upcoming enhancements planned for the next phase—not yet implemented:",
            "Round Trip booking workflow and ticket cancellation flow."
          ]
        }
      ],
      contributions: [
        "Explored the third-party API demo website to understand flight booking workflows.",
        "Learned the fundamentals of domestic and international flight booking.",
        "Understood One-Way and Round Trip travel types.",
        "Explored direct and connecting flight experiences.",
        "Designed the One-Way flight booking interface.",
        "Structured the flight search and selection experience.",
        "Worked on flight results, available filters, and sorting interfaces.",
        "Designed fare details and additional service selection experiences.",
        "Worked on baggage, meal, and seat selection interfaces.",
        "Designed segment-wise seat and meal selection for connecting flights.",
        "Considered price updates based on selected additional services.",
        "Designed the traveller information and payment stages.",
        "Adapted the UI to match the functionality supported by the integrated API."
      ],
      learnings: [
        { num: "01", title: "Learning a New Product Domain", text: "Flight booking was new to me, so exploring the API demo helped me understand the booking process, terminology, and different travel options." },
        { num: "02", title: "Understanding Complex Booking Workflows", text: "Unlike simpler booking experiences, flight booking involves multiple stages, additional services, fare options, and different flight combinations. I learned how to organise these details into a structured user journey." },
        { num: "03", title: "Designing for Different Flight Types", text: "Understanding direct and connecting flights helped me consider how different journey structures should be presented within the interface." },
        { num: "04", title: "Handling Dynamic Pricing & Add-On Services", text: "Meal, baggage, and seat selections can influence the total booking price. This helped me understand the importance of presenting selection details and price updates clearly." },
        { num: "05", title: "Designing Segment-Wise Selection Experiences", text: "Working on connecting flight selection taught me how to organise separate seat and meal preferences for multiple flight segments within a single journey." },
        { num: "06", title: "Designing Within API Capabilities", text: "Exploring the API demo before designing helped me align the UI with the actual functionality supported by the integrated service." }
      ],
      finalTakeaways: [
        "This project helped me step into a completely new product domain and expand my understanding of travel technology.",
        "It taught me that designing a flight booking experience requires more than creating search and results screens. It involves understanding different flight types, presenting complex travel information, managing additional service selections, and guiding users through a structured booking journey.",
        "Most importantly, I learned how to independently explore an unfamiliar product, understand its technical capabilities, and translate that understanding into practical UI/UX designs."
      ],
      liveHighlights: [
        "Sticky PyOlliv navigation highlighting the Flight tab across travel services",
        "Flight search card featuring From/To airport inputs, swap action, dates, traveller/class selector, and special fare pills",
        "Popular routes, promotional offer cards, and flight-booking guidance sections visible on the live page"
      ]
    },

    {
      slug: "booking-control",
      index: "06",
      title: "Booking Control",
      company: "PyOlliv",
      domain: "Hospitality Technology",
      category: "PMS Module / Operations",
      platform: "Web application",
      depth: "Module deep-dive (PMS)",
      role: "UI/UX Designer",
      ownership: "Contributed / Confirm scope",
      layout: "panoramic",
      filters: ["SaaS", "Enterprise"],
      pills: ["PyOlliv", "PMS Module"],
      mockupType: "booking-control",
      thumbnail: "assets/thumb-booking-control-new.jpg",
      thumbnailAlt: "3D stylized panoramic diorama representing Booking Control PMS Module",
      isPlaceholderImage: true,
      summary:
        "Core PMS operational workflow for multi-room status visibility, selective room cancellation dependencies, transparent OTA folios and day-end sequence.",
      draftNote:
        "Booking Control is a core workstream/module within the Property Management System (PMS), presented separately here to spotlight room-level operational UX. The preview below is an illustrative placeholder mockup—replace with approved redacted screenshots before publishing.",
      overview:
        "A dedicated look at the Booking Control module inside PyOlliv's Property Management System (PMS), addressing multi-room reservation states, room assignment dependencies, selective cancellation Clarity, and transparent folio breakdowns.",
      sections: [
        { label: "Room-Level State Visibility", body: ["Within a single multi-room booking, individual rooms can hold different states simultaneously. Making states explicit—such as “2 In-House · 1 Pending · 2 Checked-Out”—reduces reliance on a single ambiguous booking label."] },
        { label: "Selective Cancellation & Dependencies", body: ["When cancelling only selected rooms (e.g., “3 Deluxe rooms; cancel 1”), the interface clearly communicates quantity and blocks cancellation of assigned rooms until they are unassigned first."] },
        { label: "Folio & OTA Breakdown", body: ["Separating total, collected, pending, and complimentary amounts Clarifies balance adjustments versus refunds, alongside transparent OTA deduction calculation (Total − OTA Payable = OTA Deduction)."] },
        { label: "UI Screens & Verification", screenSlots: [{ title: "Actual Booking Control UI", desc: "Replace with approved redacted screenshot of room-level booking control." }, { title: "Cancellation / Folio Modal", desc: "Replace with actual cancellation dependency or folio adjustment screen." }] }
      ]
    },

    {
      slug: "hr-management",
      index: "07",
      title: "HR Management System",
      company: "PyOlliv",
      domain: "HR Technology",
      category: "Web App & Attendance",
      platform: "Web Application + Employee Attendance Application",
      depth: "Full case study",
      role: "UI/UX Designer",
      ownership: "Contributed to UI/UX Design",
      layout: "standard",
      filters: ["SaaS", "Enterprise"],
      pills: ["PyOlliv", "HR Tech"],
      mockupType: "hr-management",
      thumbnail: "assets/thumb-hr-management.jpg",
      thumbnailAlt: "3D stylized diorama representing HR Management System",
      isPlaceholderImage: true,
      verifiedContent: true,
      summary:
        "A web-based HR Management System designed to simplify office visitor registration, employee attendance tracking and HR-related operational workflows.",
      overview:
        "A web-based HR Management System developed in multiple phases—starting with a QR-based visitor registration experience and expanding into employee attendance management.",
      purposeParagraphs: [
        "The goal of the HR Management System was to simplify internal office administration and improve the way visitor and employee information was managed.",
        "For visitor management, the existing need was to maintain a proper record of people entering the office, identify visitors, understand their purpose of visit and help HR coordinate meetings with the concerned employees.",
        "For employee management, the system was planned to simplify attendance tracking through a dedicated employee attendance application.",
        "The overall objective was to move towards a more organised digital process for visitor registration and employee-related HR operations."
      ],
      keyObjectives: [
        "Maintain a digital record of office visitors.",
        "Identify visitors and understand their purpose of visit.",
        "Improve visibility over people entering the workplace.",
        "Help HR coordinate meetings with visitors.",
        "Verify visitor mobile numbers through OTP authentication.",
        "Reduce manual visitor registration and record-keeping.",
        "Simplify employee attendance marking."
      ],
      phases: [
        {
          code: "Phase 01",
          title: "Visitor Management",
          summary: "QR-based digital visitor registration, OTP mobile verification and HR portal visibility.",
          status: "Completed",
          isPlanned: false
        },
        {
          code: "Phase 02",
          title: "Employee Attendance Management",
          summary: "Dedicated employee attendance application for work-time login, marking and HR access.",
          status: "Completed",
          isPlanned: false
        },
        {
          code: "Phase 03",
          title: "Holiday Calendar, Payslip & Additional HR Features",
          summary: "Planned expansion covering company holidays, digital payslips and additional HR workflows.",
          status: "Planned",
          isPlanned: true
        }
      ],
      visitorParagraphs: [
        "The first phase focused on replacing manual visitor information collection with a QR-based digital registration process.",
        "Visitors arriving at the office could scan a QR code and submit their information through a registration form.",
        "The collected information became available in the HR Management Portal, allowing the HR team to review visitor details and coordinate meetings."
      ],
      visitorReasons: [
        { label: "01", text: "Who is visiting the office." },
        { label: "02", text: "Whom the visitor intends to meet." },
        { label: "03", text: "What the purpose of the visit is." },
        { label: "04", text: "How to contact the visitor when required." }
      ],
      visitorFlow: [
        {
          step: "01",
          title: "Scan QR Code",
          text: "The visitor arrives at the office and scans the displayed QR code using their mobile phone."
        },
        {
          step: "02",
          title: "Enter Visitor Details",
          text: "The visitor is redirected to the registration form and provides the required information:",
          fields: ["Full Name", "Address", "Mobile Number", "Purpose of Visit", "Visitor Photograph Upload"]
        },
        {
          step: "03",
          title: "Submit Registration Details",
          text: "After completing the required fields, the visitor submits the registration form."
        },
        {
          step: "04",
          title: "OTP Verification",
          text: "An OTP is sent to the visitor's registered mobile number. The visitor enters the OTP to verify their mobile number and complete the registration process.",
          highlight: true
        },
        {
          step: "05",
          title: "HR Portal",
          text: "After successful OTP verification, the submitted visitor information becomes available in the HR Management Portal."
        },
        {
          step: "06",
          title: "Meeting Coordination",
          text: "The HR team reviews the visitor information and arranges the meeting with the concerned person."
        }
      ],
      visitorUxFocus: [
        "Simplifying the visitor registration process.",
        "Making form completion straightforward.",
        "Organising visitor information into structured fields.",
        "Supporting mobile number verification through OTP.",
        "Making submitted visitor details accessible to HR.",
        "Connecting visitor registration with HR meeting coordination."
      ],
      attendanceParagraphs: [
        "The second phase introduced an employee attendance management experience through a dedicated attendance application.",
        "Employees use the attendance application to log in during their working hours, and their attendance is marked through the application.",
        "The attendance information is made available for HR-related operations."
      ],
      attendanceFeatures: [
        "Employee login through the attendance application.",
        "Work-time attendance marking.",
        "Attendance information accessible for HR operations."
      ],
      attendanceUxFocus: [
        "Creating a straightforward employee login experience.",
        "Keeping the attendance marking process simple.",
        "Designing a clear employee-facing application experience.",
        "Making attendance-related information accessible for HR operations."
      ],
      plannedFeatures: [
        {
          title: "Holiday Calendar Management",
          bullets: [
            "Display company holidays.",
            "Provide employees with access to holiday information."
          ]
        },
        {
          title: "Employee Payslip Management",
          bullets: [
            "Allow employees to access their payslips.",
            "Organise salary-related documents digitally."
          ]
        },
        {
          title: "Additional HR Features",
          bullets: [
            "Further employee-related management capabilities.",
            "Additional HR operational features."
          ]
        }
      ],
      contributions: [
        "Contributing to the visitor registration interface.",
        "Designing structured visitor information collection forms.",
        "Working on the OTP verification experience.",
        "Contributing to the HR portal experience for accessing visitor information.",
        "Contributing to employee attendance management interfaces.",
        "Considering usability and clarity across visitor and employee-facing workflows."
      ],
      learnings: [
        {
          title: "Designing Multi-User Workflows",
          text: "Understanding how visitors, employees and HR staff interact with different parts of the system."
        },
        {
          title: "Form Design & Information Structure",
          text: "Learning how to organise visitor information into clear and easy-to-complete forms."
        },
        {
          title: "Verification Experience",
          text: "Understanding the importance of OTP verification within a visitor registration journey."
        },
        {
          title: "Operational Workflow Design",
          text: "Learning how to connect visitor registration with internal HR meeting coordination."
        },
        {
          title: "Phased Product Development",
          text: "Understanding how a product can expand progressively by introducing new modules across different development phases."
        }
      ]
    }
  ]
};
