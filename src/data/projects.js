// Edit project descriptions and contributions here. Optional image: "images/your-project.png" (public folder).
export const projects = {
  aspira: {
    category: "academic",
    cardMeta: "Minor project · In development",
    cardDescription:
      "Career guidance for students, connecting interests and skills with career possibilities and personalized learning roadmaps.",
    cardTags: ["React", "TypeScript", "Supabase"],
    name: "Aspira",
    meta: "Minor project / In development",
    summary:
      "An AI-based student career guidance system concept and an evolving web application for students exploring career options after school.",
    problem:
      "Students often face confusion when selecting a career because they lack clear guidance, awareness and personalized learning paths.",
    approach:
      "Collect student interests, skills and academic preferences to offer career recommendations, identify skill gaps and suggest learning roadmaps. The current development includes rule-based recommendation work; live AI is not presented as completed.",
    role: "I contributed to research, problem identification, objectives, indicators and documentation as part of a team minor project.",
    stack: ["React", "Vite", "TypeScript", "Supabase", "Tailwind CSS"],
    features: [
      "Student onboarding and profile",
      "Career recommendation and comparison concepts",
      "Skill-gap and roadmap planning",
      "Authenticated application development in progress",
    ],
    repo: "https://github.com/wankhedejaya48-arch/Aspira",
    art: "",
    mock: {
      name: "aspira.",
      rail: ["Overview", "Assessments", "Career paths", "Roadmaps"],
      title: "Find your direction",
      banner: "Your career journey",
      value: "Explore possibilities",
      cards: ["Interests", "Skills", "Roadmap"],
    },
  },
  campusflow: {
    category: "academic",
    cardMeta: "Academic project",
    cardDescription:
      "Organizing and sharing academic resources across a campus community.",
    cardTags: ["React", "TypeScript", "Supabase"],
    name: "CampusFlow",
    meta: "Academic resource management / Team project",
    summary:
      "An online academic resource management system designed around sharing, finding and organizing learning material.",
    problem:
      "Students and teachers need a central, structured way to share course resources instead of relying on scattered messages and files.",
    approach:
      "Organize resources by subject and semester, with teacher and student roles, classroom groups, resource requests and announcements.",
    role: "My focus was frontend development for the academic project.",
    stack: ["React", "Vite", "TypeScript", "Supabase", "IndexedDB"],
    features: [
      "Resource upload, browse and preview",
      "Classroom groups and announcements",
      "Bookmarks and resource requests",
      "Role-oriented dashboards",
    ],
    repo: "https://github.com/wankhedejaya48-arch/CampusFlow",
    image: "images/campusflow/dashboard.webp",
    gallery: [
      { image: "images/campusflow/onboarding.webp", title: "Academic onboarding" },
      { image: "images/campusflow/dashboard.webp", title: "Student dashboard" },
      { image: "images/campusflow/upload.webp", title: "Resource upload" },
      { image: "images/campusflow/my-uploads.webp", title: "My uploads" },
    ],
    art: "art-campus",
    mock: {
      name: "campusflow.",
      rail: ["Dashboard", "Resources", "Classroom", "Saved"],
      title: "Your academic space",
      banner: "Learning resources",
      value: "Find what you need",
      cards: ["Notes", "Assignments", "Classrooms"],
    },
  },
  triageflow: {
    category: "hackathon",
    cardMeta: "Agentic AI hackathon · Team prototype",
    cardDescription: "An educational AI-inspired triage workflow using synthetic patient scenarios and explainable rule-based logic.",
    cardTags: ["React", "TypeScript", "Rule-based AI"],
    name: "TriageFlow AI",
    meta: "Hackathon / Educational prototype",
    summary: "A collaborative prototype that explores adaptive questioning and explainable triage reasoning using synthetic cases. Not a medical device or a system for real patient triage.",
    problem: "Explore how structured questions and reasoning traces can make a simulated decision workflow easier to understand.",
    approach: "A deterministic TypeScript agent maintains a structured scenario state, detects contradictions and supports reassessment. Six synthetic scenarios are used for evaluation.",
    role: "Collaborative hackathon project; individual contribution has not been specified.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Supabase"],
    features: ["Adaptive questioning", "Structured scenario state", "Contradiction detection", "Reasoning trace and scenario evaluation"],
    repo: "https://github.com/wankhedejaya48-arch/TriageFlow_AgenticAI",
    art: "",
    mock: { name:"triageflow.",rail:["Scenario","Questions","Reasoning","Review"],title:"Scenario workspace",banner:"Synthetic case",value:"Educational simulation",cards:["State","Questions","Review"] },
  },
  rescuenet: {
    category: "hackathon",
    cardMeta: "Hackathon · Team prototype",
    cardDescription: "HeatWatch explores heatwave awareness and thermal stress monitoring with community and municipal views.",
    cardTags: ["React", "FastAPI", "Leaflet"],
    name: "RescueNet — HeatWatch",
    meta: "Hackathon / Educational prototype",
    summary: "A heatwave early-warning and thermal stress monitoring concept for Pune, with a municipal dashboard and citizen-facing app. Not an official warning or medical system.",
    problem: "Explore ways to make heat-risk information more accessible to communities and municipal teams.",
    approach: "The prototype combines ward-level risk maps, weather forecasts, simulated alerts and surveys with a FastAPI backend.",
    role: "Collaborative hackathon project; individual contribution has not been specified.",
    stack: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "Leaflet", "Capacitor", "Open-Meteo"],
    features: ["Ward risk map", "Weather forecast visualization", "Simulated alerts", "Citizen survey workflow"],
    repo: "https://github.com/wankhedejaya48-arch/RescueNet",
    art: "art-supplier",
    mock: { name:"heatwatch.",rail:["Overview","Map","Forecast","Surveys"],title:"Community heat awareness",banner:"Pune heat-risk concept",value:"Prototype data",cards:["Weather","Wards","Alerts"] },
  },
  supplier: {
    category: "concept",
    cardMeta: "Entrepreneurship · Concept",
    cardDescription:
      "A supplier-matching platform concept for MSME buyers and verified suppliers.",
    cardTags: ["UX research", "Product strategy", "MVP planning"],
    name: "Supplier Sathi",
    meta: "Entrepreneurship / Venture concept",
    summary:
      "A proposed supplier matching platform designed to help manufacturing MSMEs discover and compare reliable suppliers.",
    problem:
      "Smaller manufacturing businesses can struggle to evaluate supplier reliability, price, quality and delivery terms.",
    approach:
      "A proposed MVP would collect buyer requirements and match supplier options by relevant criteria. This is venture planning, not a live product.",
    role: "Team venture planning and research through the Wadhwani Foundation entrepreneurship program; individual technical implementation is not claimed.",
    stack: ["User research", "Product planning", "MVP design"],
    features: [
      "Proposed buyer requirement form",
      "Supplier discovery and comparison",
      "Verification and performance criteria",
      "Saved matches and feedback",
    ],
    art: "art-supplier",
    mock: {
      name: "supplier sathi.",
      rail: ["Overview", "Requirements", "Suppliers", "Compare"],
      title: "Find reliable suppliers",
      banner: "Smart supplier discovery",
      value: "Compare options",
      cards: ["Price", "Quality", "Delivery"],
    },
  },
};

// Optional detailed explanations, aligned to the features list.
export const featureDetails = {
  aspira: [
    "Build a student profile around interests, skills, and academic preferences.",
    "Help students compare career options and understand how recommendations are formed.",
    "Plan learning goals using identified skills and career roadmaps.",
    "Develop account-based access to the student experience.",
  ],
  campusflow: [
    "Upload and organize academic files by relevant course context.",
    "Support classroom groups and announcements for students and teachers.",
    "Save useful learning material and request missing resources.",
    "Provide separate areas for student and teacher workflows.",
  ],
  supplier: [
    "Collect buyer requirements as the starting point for matching.",
    "Compare supplier options against relevant purchasing criteria.",
    "Plan how supplier verification and performance information could be represented.",
    "Allow buyers to save promising options and provide feedback in the proposed MVP.",
  ],
};
