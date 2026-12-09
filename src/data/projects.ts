
import {
  Smartphone,
  Code2,
  BrainCircuit,
  Package,
} from "lucide-react";

export const projects = [

{
  slug: "maternal-health-care",
  number: "01",
  title: "Maternal Health Care",
  subtitle:
    "Empowering expectant mothers with accessible, personalized, and informative pregnancy guidance.",

  category: "Mobile health application",
  status: "Developed",
  icon: Smartphone,
  accent: "violet",

  description:
    "A Flutter-based maternal health and pregnancy companion application designed to support expectant mothers throughout their pregnancy journey. The application provides structured week-by-week pregnancy information in Amharic, fetal development insights, pregnancy tracking, personalized due-date calculations, reminders, and personal health notes, with offline access to essential maternal health content.",

  overview:
    "Maternal Health Care is a mobile application developed to make pregnancy-related information more accessible, understandable, and convenient for expectant mothers. It provides a structured digital experience covering the entire 41-week pregnancy journey, helping users follow their pregnancy progress, understand fetal development, access relevant maternal health guidance, and keep track of important pregnancy-related activities. A central focus of the application is presenting pregnancy information in Amharic, making locally accessible and language-appropriate maternal health education an integral part of the user experience. The application combines educational resources, pregnancy progress tracking, date-based calculations, reminders, and personal notes within a single mobile platform.",

  problem:
    "Accessing reliable, understandable, and continuously available pregnancy information can be challenging for expectant mothers, particularly when educational resources are not available in their preferred language or require a continuous internet connection. Additionally, following fetal development, understanding pregnancy stages, estimating delivery dates, and keeping track of important pregnancy activities can involve using multiple disconnected resources. These challenges create an opportunity for a localized, accessible, and easy-to-use digital maternal health companion.",

  solution:
    "Developed an integrated Flutter mobile application that brings essential pregnancy information and tracking capabilities together in one platform. The application organizes maternal health education across 41 pregnancy weeks, provides Amharic-language content, calculates pregnancy progress using the last menstrual period (LMP), estimates the expected delivery date, identifies the current trimester, and offers reminders and personal notes. By bundling structured pregnancy information and resources within the application, users can access essential educational content without depending on an active internet connection.",

  role:
    "Mobile application development, UI/UX design, pregnancy tracking logic, data modeling, Amharic content integration, local asset management, reminder functionality, and Android application deployment.",

  technologies: [
    "Flutter",
    "Dart",
    "Material Design",
    "JSON",
    "Local Asset Management",
    "Android",
    "Local Notifications",
  ],

  features: [
    {
      title: "Complete 41-week pregnancy journey",
      description:
        "Provides structured pregnancy information covering all 41 weeks, allowing expectant mothers to explore the different stages of pregnancy and understand the changes taking place throughout the journey. Information is organized into a nine-month and week-based navigation experience for convenient exploration.",
    },
    {
      title: "Amharic maternal health education",
      description:
        "Presents pregnancy-related educational information in Amharic, making essential maternal health content more accessible to local users. The content is organized into structured weekly sections to support progressive learning and easier understanding of pregnancy-related changes.",
    },
    {
      title: "Fetal growth and development",
      description:
        "Helps users explore fetal development throughout pregnancy, providing week-specific information about the baby's growth, physical development, and important milestones. The experience connects pregnancy progression with relevant developmental information.",
    },
    {
      title: "Pregnancy week and trimester calculator",
      description:
        "Uses the user's last menstrual period (LMP) to calculate the estimated pregnancy progress, identify the current pregnancy week, determine the trimester, and estimate the expected delivery date. This provides a more personalized pregnancy-tracking experience.",
    },
    {
      title: "Interactive pregnancy navigation",
      description:
        "Provides dedicated month and week navigation to move between different pregnancy stages. The interface separates the navigation controls from the vertically scrollable pregnancy information, making it easier to explore weekly content without losing navigation accessibility.",
    },
    {
      title: "Personal reminders and notifications",
      description:
        "Includes a reminder feature to help users keep track of important pregnancy-related activities and scheduled tasks. Notifications provide an additional layer of support for maintaining awareness of important personal reminders.",
    },
    {
      title: "Personal pregnancy notes",
      description:
        "Allows users to record personal observations, thoughts, questions, and pregnancy-related notes. Notes are stored persistently so users can return to their recorded information when needed.",
    },
    {
      title: "Offline information accessibility",
      description:
        "Uses locally bundled JSON data and application assets to make the pregnancy information available without requiring continuous internet connectivity. This supports accessibility in environments where network availability may be limited or inconsistent.",
    },
    {
      title: "Integrated maternal health services",
      description:
        "Brings pregnancy tracking, fetal development information, educational resources, reminders, and personal notes into a unified application experience through an organized service navigation interface.",
    },
    {
      title: "User-centered mobile experience",
      description:
        "Uses a structured interface with bottom navigation, drawer-based access, an IndexedStack screen architecture, and a consistent visual theme to create a coherent and accessible mobile experience.",
    },
  ],

  architecture: [
    "Flutter Mobile Application",
    "Dart Application Logic",
    "Pregnancy Tracking Controller",
    "Structured JSON Data",
    "Bundled Local Assets",
    "Local Notifications",
    "Android APK Deployment",
  ],

  challenges: [
    {
      title: "Structuring extensive pregnancy information",
      description:
        "Organizing pregnancy education across 41 weeks required a consistent content structure that could support weekly navigation, fetal development information, and detailed maternal health guidance without making the application difficult to maintain.",
      approach:
        "Designed a structured JSON-based data model and integrated it with Flutter's asset management system. This separated pregnancy information from the presentation layer and enabled the application to load and display week-specific content dynamically.",
    },
    {
      title: "Making maternal health information locally accessible",
      description:
        "Ensuring that pregnancy education could be accessed by Amharic-speaking users while remaining available in environments with limited internet connectivity was an important application requirement.",
      approach:
        "Integrated Amharic pregnancy content directly into the application's bundled resources, enabling offline access to the educational information without depending on remote content services.",
    },
    {
      title: "Implementing accurate pregnancy progress tracking",
      description:
        "Providing a personalized pregnancy experience required translating a user's last menstrual period into meaningful pregnancy information, including gestational age, current week, trimester, and estimated delivery date.",
      approach:
        "Implemented date-based pregnancy calculations using the LMP as the reference point and connected the calculated progress to the application's week-based pregnancy information.",
    },
    {
      title: "Managing navigation and long-form content",
      description:
        "Displaying detailed pregnancy information while maintaining convenient access to week navigation required careful handling of screen layout and scrolling behavior.",
      approach:
        "Used an organized screen architecture with IndexedStack navigation and separated the fixed week-navigation controls from the scrollable pregnancy content to improve usability.",
    },
    {
      title: "Maintaining a consistent mobile experience",
      description:
        "Combining several services, including pregnancy tracking, fetal growth, reminders, notes, and educational content, required a coherent navigation structure and consistent visual presentation.",
      approach:
        "Organized the application into dedicated service screens and integrated them through a unified home interface, drawer navigation, and bottom navigation.",
    },
  ],

  outcomes: [
    "Developed a dedicated maternal health mobile application using Flutter.",
    "Organized pregnancy education across a complete 41-week pregnancy journey.",
    "Integrated Amharic pregnancy information to improve local accessibility.",
    "Implemented personalized pregnancy progress and estimated delivery date calculations using LMP.",
    "Integrated fetal growth information and week-specific pregnancy guidance.",
    "Provided reminders and persistent personal note-taking capabilities.",
    "Enabled offline access through locally bundled JSON data and application assets.",
    "Established a structured and maintainable application architecture.",
    "Prepared the application for Android release and APK distribution.",
  ],

  links: {
    github: "",
    live: "",
    publication: "",
  },

  images: [
    "images/projects/maternal-app/photo_1.jpg",
    "images/projects/maternal-app/photo_2.jpg",
    "images/projects/maternal-app/photo_3.jpg",
    "images/projects/maternal-app/photo_4.jpg",
  ],

  nextProject: "teamtrack",
},

  {
    slug: "teamtrack",
    number: "02",
    title: "TeamTrack / DailyTracker",
    subtitle: "A smarter approach to team productivity and project tracking.",
    category: "Business application",
    status: "Developed",
    icon: Smartphone,
    accent: "teal",

    description:
      "A Flutter-based team and timesheet management platform designed to simplify daily activity reporting, project monitoring, and managerial review processes.",

    overview:
      "TeamTrack was developed to improve how teams record their daily work, manage project activities, and monitor time allocation. The application provides a centralized environment where employees submit daily work logs while managers review, approve, or request revisions.",

    problem:
      "Managing employee activities and project time through disconnected reporting processes can make it difficult to maintain accurate records, monitor project progress, and ensure accountability.",

    solution:
      "A centralized digital platform that connects employee reporting, project tracking, approval workflows, and management oversight in one application.",

    role: "Application development, system design, database integration and workflow implementation",

    technologies: [
      "Flutter",
      "Dart",
      "Firebase Authentication",
      "Cloud Firestore",
      "Supabase",
    ],

    features: [
      {
        title: "Daily activity logging",
        description:
          "Employees submit daily work activities, record time spent, and associate their work with specific projects.",
      },
      {
        title: "Manager approval workflow",
        description:
          "Managers review submitted logs, approve entries, or request corrections and resubmissions.",
      },
      {
        title: "Project monitoring",
        description:
          "Track project hours, allocated budgets, remaining resources, and employee contributions.",
      },
      {
        title: "Leave and backfill management",
        description:
          "Support leave records and authorized backfilling of missed daily reports.",
      },
      {
        title: "Budget management",
        description:
          "Manage project budget requests and monitor resource utilization.",
      },
      {
        title: "Document management",
        description:
          "Integrate document storage and supporting project documentation.",
      },
    ],

    architecture: [
      "Flutter Web",
      "Firebase Authentication",
      "Cloud Firestore",
      "Supabase Storage",
    ],

    challenges: [
      {
        title: "Maintaining data consistency",
        description:
          "Ensuring that project hours and budget balances remain accurate as activities are submitted and approved.",
        approach:
          "Using structured database operations and transaction-based updates.",
      },
      {
        title: "Workflow coordination",
        description:
          "Connecting employee submissions with managerial review and resubmission processes.",
        approach:
          "Implementing clearly defined approval states and role-based workflows.",
      },
    ],

    outcomes: [
      "Centralized daily work reporting",
      "Structured employee-manager approval processes",
      "Improved visibility into project hours and budgets",
      "A foundation for future workforce analytics",
    ],

    links: {
      github: "",
      live: "",
      publication: "",
    },
      images: [
    "images/projects/teamTrack-web/photo_1.png",
    "images/projects/teamTrack-web/photo_2.png",
    "images/projects/teamTrack-web/photo_3.png",
  ],
    nextProject: "leather-stock",
  },

    {
    slug: "leather-stock",
    number: "03",
    title: "LeatherTrack / Leather Stock Management",
    subtitle: "From raw hide to finished bag: every cost, every stock count, every sale in one place.",
    category: "Business application",
    status: "In development",
    icon: Package,
    accent: "amber",

    description:
      "A Flutter and Supabase application for leather goods businesses that tracks raw materials, production batches, workshop-to-shop transfers, daily sales, and real profit and loss across a separate workshop and retail shop.",

    overview:
      "LeatherTrack was designed for a leather products manufacturer that produces bags and other goods in one location and sells them in another. Raw materials such as leather, zippers, and accessories are recorded as they are purchased. They are converted into finished products through production batches, moved from the workshop to the shop, and sold through a daily sales log. At every step the system keeps cost, quantity, and stock in sync, so the owner can see what is available, what has been made, what has been sold, and whether the business is actually making a profit.",

    problem:
      "Leather businesses often track materials, production, and sales in notebooks or scattered spreadsheets. Material usage is estimated rather than measured, and stock is split between a workshop and a shop that cannot see each other. The true production cost of each bag is unclear, so owners struggle to know their real margins, what is running low, or what is sitting unsold.",

    solution:
      "A single connected system that follows the whole lifecycle of a product. Purchases feed material stock, production batches consume materials and create finished goods at a calculated cost, transfers move goods between locations, and sales record revenue against that cost. An owner dashboard turns all of this into clear KPIs, charts, and profit and loss reports.",

    role: "Product planning, database design, security rules, Flutter application development, and deployment preparation",

    technologies: [
      "Flutter",
      "Dart",
      "Supabase (PostgreSQL)",
      "Row Level Security (RLS)",
      "SQL functions",
      "Android (APK)",
    ],

    features: [
      {
        title: "Raw material and purchase tracking",
        description:
          "Record leather (measured per square foot), zippers, and other materials with purchase cost, supplier details, and live remaining stock.",
      },
      {
        title: "Product and recipe definitions",
        description:
          "Define each product, such as a bag model, with the exact materials and quantities it requires, so costs are calculated automatically instead of estimated.",
      },
      {
        title: "Production batches",
        description:
          "Log what was produced in each batch. Materials are deducted from stock and the cost per finished unit is calculated from real material usage.",
      },
      {
        title: "Workshop-to-shop transfers",
        description:
          "Move finished goods between the workshop and the shop, keeping a separate and accurate stock count for each location.",
      },
      {
        title: "Daily sales log",
        description:
          "Record sales as they happen, with quantities and prices, building a daily history that links revenue to production cost.",
      },
      {
        title: "Stock overview",
        description:
          "See materials in stock, finished products in the workshop, and products available in the shop in one consolidated view.",
      },
      {
        title: "Expenses and profit and loss",
        description:
          "Add operating expenses and view profit and loss reports that combine material cost, expenses, and sales revenue.",
      },
      {
        title: "Owner analytics dashboard",
        description:
          "An Overview, Operations, and Finance dashboard with KPIs and charts that give the owner an at-a-glance picture of the business.",
      },
      {
        title: "Stock adjustments",
        description:
          "Correct stock for damage, waste, or counting differences through a recorded adjustment, so every change is traceable.",
      },
      {
        title: "Team and role management",
        description:
          "The owner creates staff accounts and assigns roles and shops, controlling who can see and do what.",
      },
    ],

    architecture: [
      "Flutter (Android APK)",
      "Supabase Authentication",
      "Supabase PostgreSQL database",
      "SQL functions for stock and cost logic",
      "Row Level Security policies",
    ],

    challenges: [
      {
        title: "Accurate cost per product",
        description:
          "A bag's true cost depends on the leather area and accessories actually used, and material prices change between purchases.",
        approach:
          "Defining product recipes and calculating batch cost from recorded material usage inside the database.",
      },
      {
        title: "Stock across two locations",
        description:
          "The workshop and the shop hold different stock, and goods move between them, which makes simple counters unreliable.",
        approach:
          "Modelling transfers as recorded movements so each location's stock is derived from its own history.",
      },
      {
        title: "Protecting business data",
        description:
          "Owners, managers, and staff should each see only what their role allows, especially financial figures.",
        approach:
          "Applying Row Level Security policies in Supabase and testing them before building the screens.",
      },
      {
        title: "Turning records into insight",
        description:
          "A plain list of pages does not help an owner make decisions.",
        approach:
          "Redesigning the owner screen into Overview, Operations, and Finance tabs built around KPIs and charts.",
      },
    ],

    outcomes: [
      "One source of truth for materials, production, stock, and sales",
      "Real production cost and profit per product instead of estimates",
      "Clear visibility of workshop and shop stock",
      "A secure, role-based system ready for daily use on Android",
      "A foundation for future reporting and forecasting",
    ],

    links: {
      github: "",
      live: "",
      publication: "",
    },

      images: [
    "images/projects/leatherStock-web/photo_1.jpg",
  ],

    nextProject: "industrial-automation",
  },

  {
    slug: "industrial-automation",
    number: "04",
    title: "Industrial Automation Web Experience",
    subtitle: "Connecting engineering capabilities with digital experiences.",
    category: "Web development",
    status: "Developed",
    icon: Code2,
    accent: "blue",

    description:
      "A modern corporate website developed to present industrial automation services, engineering capabilities, and technology solutions.",

    overview:
      "The project focuses on building a professional digital presence for an industrial automation company, communicating its engineering expertise, technology partnerships, and solutions through a structured and engaging web experience.",

    problem:
      "Industrial technology companies need a professional digital platform that communicates complex engineering solutions clearly while building credibility with prospective clients.",

    solution:
      "A responsive, modern website with structured service presentations, technology information, project showcases, and accessible contact experiences.",

    role: "Frontend development, UI implementation, responsive design and website optimization",

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "React Router",
    ],

    features: [
      {
        title: "Responsive interface",
        description:
          "A consistent browsing experience across desktop, tablet, and mobile devices.",
      },
      {
        title: "Service presentation",
        description:
          "Organized presentation of industrial automation and engineering solutions.",
      },
      {
        title: "Technology showcase",
        description:
          "Present technology partners, platforms, and industrial capabilities.",
      },
      {
        title: "Interactive experience",
        description:
          "Use thoughtful animations, navigation, and visual elements to improve engagement.",
      },
    ],

    architecture: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],

    challenges: [],
    outcomes: [
      "A modern corporate digital presence",
      "Clearer presentation of technical services",
      "Responsive and maintainable frontend architecture",
    ],

    links: {
      github: "",
      live: "https://adanetech.com",
      publication: "",
    },

      images: [
    "images/projects/adaneTech-web/photo_1.png",
    "images/projects/adaneTech-web/photo_2.png",
    "images/projects/adaneTech-web/photo_3.png",
    "images/projects/adaneTech-web/photo_4.png",
  ],
    nextProject: "fairness-aware-learning",

  },

  {
    slug: "fairness-aware-learning",
    number: "05",
    title: "Fairness-Aware Multi-Agent Learning",
    subtitle: "Balancing collective performance with equitable outcomes.",
    category: "AI research",
    status: "Published research",
    icon: BrainCircuit,
    accent: "violet",

    description:
      "Research on adaptive welfare weighting for improving fairness integration in cooperative multi-agent proximal policy optimization.",

    overview:
      "This research investigates the challenge of balancing collective performance and equitable reward distribution in cooperative multi-agent reinforcement learning. It introduces adaptive welfare weighting to dynamically integrate fairness considerations into policy optimization.",

    problem:
      "Conventional cooperative reinforcement learning approaches may maximize collective reward while allowing unequal reward distribution among agents, potentially leaving some agents consistently disadvantaged.",

    solution:
      "An adaptive welfare weighting framework that dynamically adjusts the influence of fairness and reward optimization during policy learning.",

    role: "Research design, methodology development, implementation, experimentation and academic writing",

    technologies: [
      "Python",
      // "Multi-Agent Reinforcement Learning",
      "RL",
      "PPO",
      "MAS",
      "scikit-learn",
      "Deep Learning",
      "PyTorch",
      "Fairness Evaluation",
    ],

    features: [
      {
        title: "Adaptive welfare weighting",
        description:
          "Dynamically estimates welfare weights to integrate fairness into policy optimization.",
      },
      {
        title: "Cooperative policy learning",
        description:
          "Uses multi-agent policy optimization to improve collective task performance.",
      },
      {
        title: "Attention-based extension",
        description:
          "Investigates self-attention as an extension to the adaptive welfare weighting framework.",
      },
      {
        title: "Fairness evaluation",
        description:
          "Evaluates reward distribution using Gini welfare and coefficient of variation alongside collective reward.",
      },
    ],

    architecture: [
      "Multi-Agent PPO",
      "Adaptive Welfare Weighting",
      "Neural Network Critic",
      "Self-Attention Extension",
      "Gini-Based Evaluation",
    ],

    challenges: [
      {
        title: "Balancing fairness and efficiency",
        description:
          "Improving equitable reward distribution without sacrificing overall cooperative performance.",
        approach:
          "Introducing adaptive welfare weights into the policy optimization objective.",
      },
      {
        title: "Evaluating equitable outcomes",
        description:
          "Collective reward alone does not adequately describe how rewards are distributed among agents.",
        approach:
          "Combining collective reward evaluation with Gini welfare and coefficient of variation.",
      },
    ],

    outcomes: [
      "Developed an adaptive welfare weighting framework",
      "Improved reward distribution in the evaluated cooperative learning setting",
      "Explored a self-attention-based extension",
      "Published research in IEEE Access",
    ],

    links: {
      github: "",
      live: "",
      publication: "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11435348",
    },

      images: [
    "images/projects/thesis-doc/photo_1.png",
    "images/projects/thesis-doc/photo_2.png",
    "images/projects/thesis-doc/photo_3.png",
  ],

    nextProject: "healthcare-analytics",
  },
];
