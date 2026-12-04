import React, { useState } from 'react';
import { Heart, Home, Notebook as Robot, Calculator, ClipboardList, Newspaper, Lock, Brain, ShieldCheck, ShoppingCart, FileSearch } from 'lucide-react';




interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  publicationLink?: string;
  githubLink?: string;
  icon: React.ElementType;
  points: string[];
  year: string;
}

interface ProjectsProps {
  isDarkMode: boolean;
}

const projects: Project[] = [
  {
    title: "AI PDF Content Query App",
    description: "Developed an offline-capable AI-powered PDF question-answering application that enables users to upload academic and technical documents and ask contextual questions in natural language. Uses Hugging Face DistilBERT for extractive question answering, with session-based Q&A history and downloadable responses, without requiring external API keys.",
    image: "https://blog.getodin.ai/wp-content/uploads/al_opt_content/IMAGE/blog.getodin.ai/wp-content/uploads/2024/07/How-AI-for-PDF-Analysis-Can-Boost-Your-Workflow.png.bv.webp",
    technologies: [
      "Python", "Streamlit", "Hugging Face Transformers",
      "DistilBERT", "PyTorch", "PyMuPDF", "NLP"
    ],
    githubLink: "https://github.com/sreelekshmisajuk/pdf-query-ai-app.git",
    icon: FileSearch,
    points: [
      "Developed a PDF question-answering system using the Hugging Face DistilBERT model for contextual information extraction.",
      "Implemented PDF text extraction and page-level processing using PyMuPDF.",
      "Built an interactive Streamlit interface supporting PDF uploads and multiple natural-language questions.",
      "Added session-based question-and-answer history and downloadable responses in TXT format.",
      "Implemented local interaction logging and theme customization, enabling operation without external LLM API keys."
    ],
    year: "2026"
  },
  {
    title: "Advanced Emotional Intelligence (EQ) Assessment System",
    description: "Developed a Django-based web application that evaluates emotional intelligence through profession-specific scenarios and reflective questions. Uses Hugging Face Transformer models for emotion and sentiment analysis to calculate category-wise EQ scores and generate visual insights with personalized feedback.",
    image: "https://epaouydin3q.exactdn.com/wp-content/uploads/2024/11/AI-powered-emotional-intelligence-assessments-in-simulations.jpg?strip=all&lossy=1&ssl=1",
    technologies: [
      "Python", "Django", "Hugging Face Transformers",
      "Natural Language Processing", "Sentiment Analysis",
      "Emotion Detection", "SQLite", "HTML", "CSS", "Chart.js"
    ],
    githubLink: "https://github.com/sreelekshmisajuk/Advanced-Emotional-Intelligence-EQ-Assessment-System.git",
    icon: Brain,
    points: [
      "Developed an interactive EQ assessment workflow with profession-specific scenarios and contextual reflective questions.",
      "Integrated Transformer-based NLP models to analyze emotional tone, sentiment polarity, and emotional intensity in user responses.",
      "Implemented response validation and normalized scoring across nine emotional intelligence dimensions.",
      "Built result visualizations with category-wise EQ scores, emotional breakdowns, and overall assessment interpretations.",
      "Created a Django-based application with dynamic templates, session handling, and assessment retake functionality."
    ],
    year: "2026"
  },
  {
    title: "Mini RAG QA System – Document-Based Question Answering",
    description: "Developed a Retrieval-Augmented Generation (RAG) application that enables users to upload PDF, DOCX, and TXT documents and ask questions based on their content. Uses semantic search with Sentence Transformers and FAISS to retrieve relevant document chunks, then generates context-grounded answers using the Falcon-RW-1B language model.",
    image: "https://miro.medium.com/1*CQVeHk9FDBX0GGPy73rdSQ.jpeg",
    technologies: [
      "Python", "Streamlit", "LangChain", "Hugging Face",
      "Falcon-RW-1B", "Sentence Transformers",
      "FAISS", "RAG", "NLP"
    ],
    githubLink: "https://github.com/sreelekshmisajuk/Mini-RAG-QA-System.git",
    icon: FileSearch,
    points: [
      "Implemented document ingestion and text extraction for PDF, DOCX, and TXT files.",
      "Applied recursive character text splitting with 500-character chunks and 100-character overlap.",
      "Generated semantic embeddings using all-MiniLM-L6-v2 and stored them in FAISS for similarity-based retrieval.",
      "Integrated the Falcon-RW-1B model through Hugging Face to generate answers grounded in retrieved document context.",
      "Built a Streamlit interface with document upload, question input, sample test cases, and downloadable answers."
    ],
    year: "2026"
  },
  {
    title: "DealSphere – AI-Powered Smart Shopping & Local Deal Discovery",
    description: "Developed an AI-powered shopping platform that combines online price comparison with local retail deal discovery. Enables shoppers to compare prices across e-commerce platforms and nearby stores, optimize multi-store baskets, forecast price trends, negotiate with merchants, and access limited-time Deal Lock offers.",
    image: "https://campaignsoftheworld.com/wp-content/uploads/2026/08/ai-powered-shopping-search-tools-ecommerce-cotw.webp",
    technologies: [
      "Python", "Django", "Django REST Framework", "PyTorch",
      "Scikit-learn", "Pandas", "NumPy", "LSTM",
      "Random Forest", "CNN", "OpenCV", "Redis",
      "Celery", "Django Channels", "PostgreSQL",
      "JavaScript", "Chrome Extension API", "Bootstrap 5"
    ],
    githubLink: "https://github.com/sreelekshmisajuk/dealsphere.git",
    icon: ShoppingCart,
    points: [
      "Developed a smart shopping platform for comparing prices across major e-commerce marketplaces and nearby retail stores.",
      "Implemented machine learning-based product ranking using Random Forest and configurable price, distance, delivery, and merchant reliability weights.",
      "Designed an LSTM-based price forecasting component to analyze historical prices and estimate future price trends.",
      "Built a basket optimization engine using dynamic programming and greedy algorithms to identify cost-effective multi-store purchases.",
      "Integrated CNN-based visual product classification, barcode lookup, and a Chrome extension for browser-based shopping insights.",
      "Developed customer, merchant, and admin modules for inventory management, price negotiations, Deal Lock offers, and platform analytics."
    ],
    year: "2026"
  },
  {
    title: "SafePassage – AI-Powered Urban Safety & Risk Prediction Platform",
    description: "Developed an AI-powered urban safety platform that uses historical crime data, machine learning, and geospatial analytics to estimate location-based risk levels and support safer travel decisions. Includes dedicated portals for tourists, night shift workers, employers, and administrators, with emergency SOS, commute check-ins, risk maps, and incident management.",
    image: "https://cdn.isid.com/wp-content/uploads/sites/7/2023/07/challenge2-1.jpg",
    technologies: [
      "Python", "Django", "Django REST Framework", "Scikit-learn",
      "Pandas", "NumPy", "Random Forest", "Machine Learning",
      "Leaflet.js", "OpenStreetMap", "Django Channels",
      "Bootstrap 5", "SQLite", "PostgreSQL"
    ],
    githubLink: "https://github.com/sreelekshmisajuk/safepassage-.git",
    icon: ShieldCheck,
    points: [
      "Developed a machine learning pipeline using historical crime datasets and engineered geographical and temporal features to classify urban areas into low, medium, and high risk categories.",
      "Evaluated multiple classification algorithms and selected Random Forest for location-based risk prediction.",
      "Implemented geospatial risk maps and safety-oriented route recommendations using Leaflet.js and OpenStreetMap.",
      "Designed tourist and night shift worker portals with emergency SOS, scheduled safety check-ins, and emergency escalation workflows.",
      "Built employer and admin dashboards for workforce safety monitoring, incident management, and risk-zone administration."
    ],
    year: "2026"
  },
  {
    title: "Recon – Policy-Aware AI Governance & Harness Platform",
    description: "Developed a policy-aware AI governance platform that evaluates employee requests against organizational policies, security requirements, and engineering standards before generating AI guidance. Integrates deterministic guardrails, Google Gemini, and MCP tools with a centralized governance dashboard for policy evaluation, risk assessment, and decision tracking.",
    image: "https://images.contentstack.io/v3/assets/blt38f1f401b66100ad/bltc5b3272e7a8de385/6ace46824914c1d7006eaf25/ai-governance.jpg?width=372&quality=80&format=auto&cache=true&immutable=true&cache-control=max-age%253D31536000",
    technologies: [
      "Python",
      "FastAPI",
      "React 19",
      "TypeScript",
      "Google Gemini API",
      "MCP",
      "LLM Harness",
      "Pydantic",
      "SQLite",
      "Tailwind CSS",
      "Zustand",
      "TanStack Query",
      "Zod"
    ],
    githubLink: "https://github.com/sreelekshmisajuk/recon.git",
    icon: ShieldCheck,
    points: [
      "Developed deterministic policy enforcement and guardrails for security, code reviews, architecture decisions, and deployment restrictions.",
      "Integrated Google Gemini for contextual policy evaluation and AI-generated engineering recommendations.",
      "Implemented severity locking to prevent LLM responses from weakening deterministic policy decisions.",
      "Built an MCP server enabling AI clients such as Claude Code and Cursor to access policy-aware tools.",
      "Developed a React-based governance dashboard for policy management, AI playground, evaluation history, and decision tracking."
    ],
    year: "2026"
  },
  {
    title: "StudyLens AI – Intelligent Student Study Session Analysis Platform",
    description: "Developed a full-stack AI-powered platform that analyzes recorded student study sessions using computer vision, YOLO object detection, and MediaPipe pose estimation. Generates activity analytics and personalized academic feedback using LLMs, with an admin dashboard for video review, analysis verification, and recommendations.",
    image: "https://www.learningamplified.ai/storage/rss-feed/2026-06-03-102439_386313615.jpg",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "YOLO",
      "OpenCV",
      "MediaPipe",
      "OpenAI API",
      "Gemini API",
      "Celery",
      "Redis",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker"
    ],
    githubLink: "https://github.com/sreelekshmisajuk/StudyLens-AI-Intelligent-Student-Study-Session-Analysis-Platform.git",
    icon: Brain,
    points: [
      "Built student and admin modules for study-session uploads, video review, analytics, and academic feedback.",
      "Implemented computer vision pipelines using YOLO, MediaPipe, and OpenCV for activity detection and temporal analysis.",
      "Integrated OpenAI and Gemini LLMs to generate evidence-based academic feedback and improvement recommendations.",
      "Implemented asynchronous video processing using Celery and Redis.",
      "Developed administrative tools for reviewing individual videos, verifying flagged activities, and publishing feedback."
    ],
    year: "2026"
  },
  {
    title: "Fetal Heart Ultrasound Image Enhancement and Anatomical Feature Recognition",
    description: "An AI-powered fetal echocardiography project that enhances ultrasound image quality using Pix2Pix GAN and identifies anatomical patterns through PCA and clustering. Integrates Grad-CAM for explainable AI, highlighting important regions in model predictions.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?fit=crop&w=800&q=80",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Pix2Pix GAN",
      "Grad-CAM",
      "Scikit-learn",
      "OpenCV",
      "PCA",
      "K-Means",
      "Hierarchical Clustering"
    ],
    publicationLink: "https://doi.org/10.1109/ICCCNT61001.2024.10724165",
    githubLink: "https://github.com/sreelekshmisaju/CLUSTER_ANALYSIS_-_PIX2PIX_GAN-_GRAD_CAM_AI.git",
    icon: Heart,
    points: ["Managed real ultrasound data", "Applied hyperparameter tuning", "Achieved industry-leading accuracy"],
    year: "2024",
  },
  {
    title: "Smart Home with Condition Monitoring",
    description: "Smart homes with advanced condition monitoring systems enhance communication...",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?fit=crop&w=800&q=80",
    technologies: ["Arduino", "IoT", "Sensors", "Embedded Systems", "C++", "Proteus"],
    publicationLink: "https://doi.org/10.1007/978-981-16-5529-6_50",
    icon: Home,
    points: ["Integrated multi-sensor data", "Developed user-friendly UI", "Utilized Arduino with sensors"],
    year: "2021",
  },
  {
    title: "Obstacle Avoiding Robot",
    description: "Created a robot with real-time obstacle detection and Bluetooth control...",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?fit=crop&w=800&q=80",
    technologies: ["Arduino", "Bluetooth", "Sensors", "Motors"],
    icon: Robot,
    points: ["Optimized sensor sensitivity", "Implemented Bluetooth control", "Achieved minimal latency"],
    year: "2019",
  },
  {
    title: "Scientific Calculator",
    description: "Developed a responsive scientific calculator with real-time computations, advanced math functions, and a smooth dark/light mode toggle using HTML, CSS, and JavaScript.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMBi7NRUZKvIwBg1v_r4rJLtR5VObAfYjc0A&s",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/sreelekshmisaju/Calculator-using-HTML-CSS-JavaScript.git",
    icon: Calculator,
    points: [
      "Implemented scientific functions (sin, cos, tan, log, sqrt, power)",
      "Designed a responsive and modern UI with CSS grid and variables",
      "Integrated smooth dark/light theme toggle using CSS variables and JS"
    ],
    year: "2025",
  },
  {
    title: "Advanced To-Do List App",
    description: "Built a feature-rich to-do list application with task due dates, priority levels, editable entries, and a responsive dark/light theme using HTML, CSS, and JavaScript.",
    image: "https://play-lh.googleusercontent.com/VPqK75BwKMtTDFF6UQS6E3GYdYqzvZfddDxoKRH-DSlXIcYLN_EeSy5OXKx0bhBTtLUU",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubLink: "https://github.com/sreelekshmisaju/To-do-List-App.git",
    icon: ClipboardList,
    points: [
      "Added date picker and priority dropdown with color-coded labels",
      "Enabled inline editing, marking as complete, and smooth deletion animations",
      "Implemented responsive UI and theme toggle with CSS transitions and JS"
    ],
    year: "2025",
  },
  {
    title: "Fake News Detection using NLP",
    description: "Developed a machine learning model that classifies news articles as fake or real using natural language processing techniques. Used TF-IDF vectorization and PassiveAggressiveClassifier to achieve high accuracy.",
    image: "https://miro.medium.com/v2/resize:fit:4800/format:webp/1*OT_N4E4FjLnwoxu58dcOJA.png",
    technologies: ["Python", "Pandas", "Scikit-learn", "NLP", "Matplotlib", "Seaborn"],
    githubLink: "https://github.com/sreelekshmisaju/Fake-News-Detection-NLP.git",
    icon: Newspaper,
    points: [
      "Cleaned and preprocessed text data from Kaggle's Fake and Real News dataset",
      "Used TF-IDF for feature extraction and trained PassiveAggressiveClassifier",
      "Evaluated model with confusion matrix, classification report, and visualizations"
    ],
    year: "2025"
  },
  {
    title: "Password Generator",
    description: "Created a desktop application that generates secure, customizable passwords based on user preferences. Built with Python and PyQt5 to provide an easy-to-use graphical interface.",
    image: "https://www.commontools.org/articles/images/6/1.svg",
    technologies: ["Python", "PyQt5", "Random", "GUI"],
    githubLink: "https://github.com/sreelekshmisaju/password-generator.git",
    icon: Lock,
    points: [
      "Designed a user-friendly GUI for generating passwords of variable length and complexity",
      "Implemented options to include uppercase, lowercase, numbers, and special characters",
      "Packaged the app into a standalone executable using PyInstaller for easy distribution"
    ],
    year: "2025"
  },


];

const AI_PRIORITY_REGEX =
  /(llm|rag|agent|generative|ai|ml|machine learning|deep learning|nlp|gan|grad-cam|yolo|mediapipe|pytorch|tensorflow|keras|scikit-learn|opencv|lstm|cnn|random forest|gemini|openai|mcp|python|fastapi|django)/i;

const getTopTechnologies = (technologies: string[], limit = 6) => {
  const prioritized = [...technologies].sort((a, b) => {
    const aMatch = AI_PRIORITY_REGEX.test(a) ? 0 : 1;
    const bMatch = AI_PRIORITY_REGEX.test(b) ? 0 : 1;
    return aMatch - bMatch;
  });
  return prioritized.slice(0, limit);
};

const Projects: React.FC<ProjectsProps> = ({ isDarkMode }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 4;
  const totalPages = Math.ceil(projects.length / projectsPerPage);
  const currentProjects = projects.slice(
    (currentPage - 1) * projectsPerPage,
    currentPage * projectsPerPage
  );

  return (
    <section id="projects" className="pt-20 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className={`text-3xl font-bold mb-8 text-center ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          Projects
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentProjects.map((project, index) => (
            <div
              key={index}
              className={`rounded-lg shadow-md p-3 flex flex-col justify-between transition-all hover:shadow-lg ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
                }`}
            >
              <div>
                <div className="flex items-center mb-2">
                  <project.icon className="w-5 h-5 text-blue-500 mr-2 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-tight line-clamp-1">{project.title}</h3>
                    <span className="text-[11px] text-gray-500">{project.year}</span>
                  </div>
                </div>

                <img src={project.image} alt={project.title} className="w-full h-24 object-cover rounded mb-2" />

                <p className="text-xs mb-2 max-h-20 overflow-y-auto pr-1 opacity-90">{project.description}</p>

                <div className="flex flex-wrap gap-1 mb-2">
                  {getTopTechnologies(project.technologies, 6).map((tech, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded text-[11px]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-2">
                {project.publicationLink && (
                  <a
                    href={project.publicationLink}
                    className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Publication
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Code
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center items-center gap-2 flex-wrap">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                currentPage === 1
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:bg-blue-600 hover:text-white'
              } ${isDarkMode ? 'bg-gray-800 text-gray-200' : 'bg-white text-gray-700 shadow-sm'}`}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : isDarkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-blue-50 shadow-sm'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                currentPage === totalPages
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:bg-blue-600 hover:text-white'
              } ${isDarkMode ? 'bg-gray-800 text-gray-200' : 'bg-white text-gray-700 shadow-sm'}`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
