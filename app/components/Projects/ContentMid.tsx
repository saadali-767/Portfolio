import React from 'react';

type Project = {
  id: number;
  heading: string;
  description: string;
  imagePath: string;
  githubUrl: string;
};

// JSON data for projects
const projectsData: Project[] = [
  {
    id: 1,
    heading: "QCS86 - Educational Website",
    description: "This React-based educational platform provides a streamlined environment for asynchronous learning, featuring core Home, About, and Classes pages tailored for students accessing pre-recorded sessions. Beyond content delivery, the application includes a centralized Settings Panel that empowers users to manage their profiles and preferences, while an integrated Chatbot offers immediate support and guidance. By focusing on a high-quality video playback experience and interactive administrative tools, the app creates a cohesive digital classroom where students can learn at their own pace with all the necessary support tools at their fingertips.",
    imagePath: "/images/QCS.png",
    githubUrl: "https://github.com/saadali-767/QCS86-Educational-Website"
  },
  {
    id: 2,
    heading: "E-Commerce Shoe Store with Chatbot",
    description: "This specialized WordPress e-commerce store leverages the WooCommerce ecosystem to blend high-fashion retail with cutting-edge personalization. An integrated AI Chatbot acts as a virtual floor manager, handling real-time customer inquiries and order tracking, while the \"Popular Shoe Predictor\" uses machine learning to analyze browsing behavior and global trends, recommending the perfect pair to every user. This combination reduces \"choice paralysis\" and boosts conversion rates by delivering a tailor-made shopping experience directly within the familiar WordPress interface.",
    imagePath: "/images/shoestore.png",
    githubUrl: "https://github.com/saadali-767/Shoe-Store-with-Chatbot"
  },
  {
    id: 3,
    heading: "Book Generator App",
    description: "This AI Book Generator utilizes a sophisticated RAG (Retrieval-Augmented Generation) pipeline to transform uploaded documents into comprehensive, structured manuscripts by grounding the LLM in the user's specific data. The process begins by vectorizing the source material into a searchable database, allowing the system to retrieve precise context and synthesize chapters that are factually accurate and free from hallucinations. By combining this intelligent retrieval with customizable stylistic controls, the platform automatically converts raw information into a professionally formatted book, complete with logical flow, thematic consistency, and ready-to-publish exports.",
    imagePath: "/images/bookgen.png",
    githubUrl: "https://github.com/saadali-767/Book-Generator"
  },
  {
    id: 4,
    heading: "The Teacher's Pet",
    description: "This integrated AI platform streamlines the learning process by combining a 24/7 interactive chatbot for personalized tutoring, a smart summarizer that distills dense content into manageable study guides, and an automated quiz maker to reinforce retention. By bridging the gap between passive reading and active mastery, the system ensures that students can clarify complex concepts, save time on note-taking, and validate their knowledge through instant, data-driven assessments.",
    imagePath: "/images/teacher.png",
    githubUrl: "https://github.com/saadali-767/Teacher-s-Pet"
  },
  {
    id: 5,
    heading: "Chat App - React",
    description: "This real-time messaging application leverages React and the MVC (Model-View-Controller) architecture to deliver a high-performance communication platform supporting both private one-to-one and dynamic group chats. By adhering to MVC principles, the app maintains a strict separation of concerns: the Model handles data logic and synchronization, the View provides a responsive React-based interface, and the Controller manages the real-time message flow and state updates. This structural clarity, combined with modern web technologies, ensures a scalable codebase that facilitates low-latency messaging and efficient state management for a seamless user experience.",
    imagePath: "/images/chatapp.png",
    githubUrl: "https://github.com/saadali-767/Chat-App-React"
  },
  {
    id: 6,
    heading: "Admin Panel Dashboard",
    description: "This Admin Panel project is a web-based dashboard application built using JavaScript, SCSS, and CSS, designed to provide a clean, responsive, and user-friendly interface for managing administrative tasks. It serves as a centralized control system where admins can manage data, monitor activities, and configure application settings efficiently. The project follows a modular structure with separate backend and public components, making it easy to extend, customize, and integrate into larger web applications while maintaining scalable and maintainable code.",
    imagePath: "/images/admin.png",
    githubUrl: "https://github.com/saadali-767/admin-panel"
  },
  {
    id: 7,
    heading: "Aspect Based Sentiment Analysis Model",
    description: "This Aspect-based Sentiment Analysis project is a Natural Language Processing (NLP) implementation that performs fine-grained sentiment analysis by identifying specific aspects within text and determining the sentiment polarity (e.g., positive, negative, neutral) associated with each aspect, enabling deeper insight into opinions than traditional sentiment models. Built primarily in Python (Jupyter Notebooks), the project leverages NLP techniques and libraries to extract aspect terms and classify their sentiments, making it useful for analyzing product reviews, social media comments, or customer feedback with detailed sentiment breakdowns at the aspect level.",
    imagePath: "/images/sentiment.png",
    githubUrl: "https://github.com/saadali-767/Aspect-Based-Sentiment-Analysis"
  },
  {
    id: 8,
    heading: "Hazir Janab Customer Mobile App",
    description: "This Hazir Janab Customer Mobile App is an Android mobile application built using Java (with Gradle configuration) that enables users to easily browse and book a variety of local handyman and home-service professionals—such as electricians, mechanics, and repair workers—based on their location, aiming to simplify daily service requests with an intuitive interface and backend API integration for seamless customer interactions. The app’s structure includes API files, database configurations, and core app logic to deliver a full-featured service booking experience targeted at on-demand services within Pakistan.",
    imagePath: "/images/hazirjanab.png",
    githubUrl: "https://github.com/saadali-767/Hazir-Janab-Customer-Mobile-App"
  },
  {
    id: 9,
    heading: "Hazir Janab Vendor Mobile App",
    description: "The HazirJanab Vendor Mobile App is an Android application built primarily with Java (with some backend support in PHP) that empowers local service providers and vendors to manage their business profiles, receive customer service requests, and handle orders efficiently through a mobile interface. Designed as the counterpart to a customer service booking platform, the app enables vendors to connect with customers seeking home-based and maintenance services, streamline job notifications, and increase their reach by digitizing their service operations for enhanced business growth and real-time engagement.",
    imagePath: "/images/vendor.png",
    githubUrl: "https://github.com/saadali-767/HazirJanab-Vendor-Mobile-App"
  },
  {
    id: 10,
    heading: "Transport Booking Website",
    description: "This Transport Booking Website is a full-stack web application designed to allow users to easily search, select, and book transport services online through a responsive and user-friendly interface. Built using HTML, CSS, JavaScript, and integrated with backend technologies such as PHP and a MySQL database, the platform handles vehicle listings, booking management, and customer data while ensuring seamless interaction between the frontend and server logic. The project demonstrates practical implementation of dynamic web development concepts, database connectivity, and real-time booking workflows, making it ideal for service-oriented transport solutions.",
    imagePath: "/images/transport.png",
    githubUrl: "https://github.com/saadali-767/Transport-Booking-Website"
  },
  {
    id: 11,
    heading: "Application Deployment & DevOps",
    description: "This Application Deployment & DevOps project is a practical implementation of modern DevOps workflows focused on automating the build, deployment, and monitoring of software applications using industry-standard tools and practices. It demonstrates continuous integration and continuous deployment (CI/CD) pipelines, containerization with Docker, configuration management, and automated deployment strategies to ensure reliable, scalable, and efficient delivery of applications across environments. The project showcases real-world DevOps principles that help streamline development operations, improve deployment consistency, and reduce manual overhead in software delivery.",
    imagePath: "/images/devops.png",
    githubUrl: "https://github.com/saadali-767/Application-Deployment-DevOps"
  }
];

const ProjectBadge = ({ project }: { project: Project }) => {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-lg overflow-hidden transition-all duration-300 flex flex-col md:flex-row w-full max-w-6xl border border-gray-200 dark:border-neutral-700 hover:scale-105 h- md:h-75 shadow-[8px_8px_0px_rgba(0,0,0,0.9)] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.25)]">
      <div className="w-full md:w-2/5 h-48 md:h-full flex-shrink-0">
        <img 
          src={project.imagePath} 
          alt={project.heading}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content Section */}
      <div className="w-full md:w-3/5 p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
        <div className="overflow-hidden">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 sm:px-3 py-1 rounded-full whitespace-nowrap">
              Featured Project
            </span>
          </div>
          
          <h3 className="text-xl sm:text-2xl font-bold text-black dark:text-white mb-2 sm:mb-3 break-words">
            {project.heading}
          </h3>

          <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed break-words">
            {project.description}
          </p>
        </div>
        
        <div className="mt-4 flex gap-3">
          <a 
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors inline-block text-center" 
            href={project.githubUrl}
          >
            View Project
          </a>
        </div>
      </div>
    </div>
  );
};

// Main Component
export default function ContentMid() {
  return (
    <div className="min-h-screen w-full px-3 py-4 sm:px-6 sm:py-6 overflow-hidden">
      <div className="max-w-5xl mx-auto w-full">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white mb-3 sm:mb-4 text-center break-words">
          Featured Projects
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-center mb-8 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base px-2 break-words">
          Explore our collection of innovative projects built with modern technologies
        </p>
        
        <div className="grid gap-8 sm:gap-10 w-full">
          {projectsData.map((project) => (
            <ProjectBadge key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}