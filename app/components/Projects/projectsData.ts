export type Project = {
  id: number;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  /** Featured cards link straight to the live site; "more" cards link to the repo */
  githubUrl?: string;
  liveUrl?: string;
  /** Featured projects use a logo (optionally theme-specific) */
  logo?: string;
  logoDark?: string;
  /** Non-featured projects use a screenshot */
  image?: string;
};

export const featuredProjects: Project[] = [
  {
    id: 1,
    title: "QCS86",
    tagline: "Online Teaching Platform",
    description:
      "A Coursera-style online learning platform built around real teaching. Students join live, interactive classes with instructors in real time, or learn at their own pace from a growing library of pre-recorded lessons — all from one dashboard, with profile management and an in-app chatbot for instant support.",
    tags: ["Live Classes", "EdTech", "React"],
    liveUrl: "https://www.qcs86.com/",
    logo: "/logos/qcs86-bg.png",
    logoDark: "/logos/qcs86-bgwhite.png",
  },
  {
    id: 2,
    title: "TransBook",
    tagline: "Carpooling Platform",
    description:
      "A carpooling platform for Pakistan that connects drivers with empty seats to passengers heading the same way. Riders search routes, compare available rides and reserve a seat in a few taps, while drivers post trips and manage bookings — cutting travel costs and road congestion at the same time.",
    tags: ["Carpooling", "Next.js", "Pakistan"],
    liveUrl: "https://transbook-user.vercel.app",
    logo: "/logos/transbook-light.png",
    logoDark: "/logos/transbook-dark.png",
  },
  {
    id: 3,
    title: "The Teacher's Pet",
    tagline: "Educational AI Assistant",
    description:
      "An educational AI assistant that brings advanced learning techniques to every student. It pairs a 24/7 tutoring chatbot with a smart summarizer that turns dense material into clear study guides, and an automated quiz generator that reinforces retention through active recall.",
    tags: ["AI", "LLM", "EdTech"],
    // liveUrl: coming soon
    logo: "/logos/teacher-light.png",
    logoDark: "/logos/teacher-dark.png",
  },
  {
    id: 4,
    title: "Jawab",
    tagline: "Learn Arabic with AI",
    description:
      "An AI-powered platform for learning Arabic. Jawab guides learners through vocabulary, grammar and real conversation using adaptive, AI-generated lessons and instant feedback — making a traditionally difficult language approachable for beginners and advanced students alike.",
    tags: ["AI", "Language Learning", "Arabic"],
    liveUrl: "https://jawab.io/en",
    logo: "/logos/jawab-bg.png",
  },
];

export const otherProjects: Project[] = [
  {
    id: 5,
    title: "Shoe Store with Chatbot",
    tagline: "E-Commerce",
    description:
      "A WooCommerce store blending retail with personalization — an AI chatbot handles inquiries and order tracking, while a popular-shoe predictor recommends pairs from browsing behavior.",
    tags: ["WordPress", "WooCommerce", "ML"],
    githubUrl: "https://github.com/saadali-767/Shoe-Store-with-Chatbot",
    image: "/images/shoestore.png",
  },
  {
    id: 6,
    title: "Book Generator",
    tagline: "RAG Pipeline",
    description:
      "Transforms uploaded documents into structured manuscripts using a RAG pipeline — vectorizing source material to retrieve precise context and synthesize hallucination-free chapters.",
    tags: ["RAG", "LLM", "Python"],
    githubUrl: "https://github.com/saadali-767/Book-Generator",
    image: "/images/bookgen.png",
  },
  {
    id: 7,
    title: "Chat App",
    tagline: "Real-Time Messaging",
    description:
      "A React messaging platform built on MVC architecture supporting private and group chats, with low-latency message flow and efficient state management.",
    tags: ["React", "MVC", "Real-Time"],
    githubUrl: "https://github.com/saadali-767/Chat-App-React",
    image: "/images/chatapp.png",
  },
  {
    id: 8,
    title: "Admin Dashboard",
    tagline: "Control Panel",
    description:
      "A responsive web dashboard for administrative tasks — managing data, monitoring activity and configuring settings through a modular, extensible structure.",
    tags: ["JavaScript", "SCSS", "Dashboard"],
    githubUrl: "https://github.com/saadali-767/admin-panel",
    image: "/images/admin.png",
  },
  {
    id: 9,
    title: "Sentiment Analysis",
    tagline: "NLP Model",
    description:
      "Aspect-based sentiment analysis that identifies specific aspects within text and classifies the polarity of each — offering deeper insight than traditional sentiment models.",
    tags: ["NLP", "Python", "ML"],
    githubUrl: "https://github.com/saadali-767/Aspect-Based-Sentiment-Analysis",
    image: "/images/sentiment.png",
  },
  {
    id: 10,
    title: "Jawab Vendor App",
    tagline: "Android",
    description:
      "The vendor counterpart to the services platform — lets providers manage business profiles, receive service requests and handle orders from a mobile interface.",
    tags: ["Java", "Android", "PHP"],
    githubUrl: "https://github.com/saadali-767/HazirJanab-Vendor-Mobile-App",
    image: "/images/vendor.png",
  },
  {
    id: 11,
    title: "Deployment & DevOps",
    tagline: "CI/CD",
    description:
      "A practical implementation of modern DevOps workflows — CI/CD pipelines, containerization with Docker, configuration management and automated deployment strategies.",
    tags: ["Docker", "CI/CD", "DevOps"],
    githubUrl: "https://github.com/saadali-767/Application-Deployment-DevOps",
    image: "/images/devops.png",
  },
];
