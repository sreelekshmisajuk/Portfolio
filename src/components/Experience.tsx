import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

interface ExperienceProps {
  isDarkMode: boolean;
}

const Experience: React.FC<ExperienceProps> = ({ isDarkMode }) => {
  return (
    <section id="experience" className="pt-20 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 
          className={`text-4xl font-extrabold mb-12 text-center tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Experience
        </h2>

        <div className="space-y-10">
          {/* Work Experience */}
          <div className={`rounded-xl shadow-xl p-8 transition duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
            <div className="flex items-center mb-6">
              <Briefcase className="w-7 h-7 text-blue-500 mr-3" />
              <h3 className="text-2xl font-semibold">Work Experience</h3>
            </div>
            
            <div className="ml-10 border-l-4 border-blue-400 pl-6 space-y-8 relative">
              <div className="relative">
                <div className="absolute -left-[38px] top-1 w-5 h-5 bg-blue-500 rounded-full"></div>
                <h4 className="text-lg font-semibold">AI/ML Project Developer</h4>
                <p className="text-gray-400">Right Soft Options, Kochi, India</p>
                <p className="text-sm text-gray-500">Jan 2026 – Apr 2026</p>
                <ul className="mt-3 space-y-2 list-disc list-inside text-gray-300">
                  <li>Developed 15+ ML, NLP, RAG and LLM projects from data preprocessing to model evaluation.</li>
                  <li>Implemented RAG pipelines for document question answering using embeddings and semantic retrieval.</li>
                  <li>Integrated AI models with Django REST APIs; evaluated models using accuracy, precision, recall and F1-score.</li>
                  <li>Guided students in writing research papers from their AI/ML projects, covering methodology, evaluation and results.</li>
                </ul>
              </div>

              <div className="relative">
                <div className="absolute -left-[38px] top-1 w-5 h-5 bg-blue-500 rounded-full"></div>
                <h4 className="text-lg font-semibold">AI Developer</h4>
                <p className="text-gray-400">Zecser Business LLP, Kochi, India</p>
                <p className="text-sm text-gray-500">Sep 2025 – Dec 2025</p>
                <ul className="mt-3 space-y-2 list-disc list-inside text-gray-300">
                  <li>Built NLP applications for text classification and customer feedback analysis using BERT, RoBERTa and DistilBERT.</li>
                  <li>Developed a citation-enabled RAG app with transformer embeddings and FAISS; semantic search over 10,000+ chunks.</li>
                  <li>Integrated AI applications with Flask, Django REST APIs and Streamlit.</li>
                </ul>
              </div>

              <div className="relative">
                <div className="absolute -left-[38px] top-1 w-5 h-5 bg-blue-500 rounded-full"></div>
                <h4 className="text-lg font-semibold">Teaching Assistant / AI-IoT Lab In-Charge</h4>
                <p className="text-gray-400">Amrita Vishwa Vidyapeetham, Kerala, India</p>
                <p className="text-sm text-gray-500">Jan 2022 – Oct 2022</p>
                <ul className="mt-3 space-y-2 list-disc list-inside text-gray-300">
                  <li>Conducted AI, ML, and IoT lab sessions for 300+ students, guiding practical implementation of machine learning pipelines and hands-on experiments using Arduino and Raspberry Pi.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Internships */}
          <div className={`rounded-xl shadow-xl p-8 transition duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
            <div className="flex items-center mb-6">
              <GraduationCap className="w-7 h-7 text-green-500 mr-3" />
              <h3 className="text-2xl font-semibold">Internships</h3>
            </div>

            <div className="ml-10 border-l-4 border-green-400 pl-6 space-y-8 relative">
              <div className="absolute -left-[14px] top-0 w-5 h-5 bg-green-500 rounded-full"></div>
              <h4 className="text-lg font-semibold">Centre for Internet Studies & Artificial Intelligence - CISAI</h4>
              <p className="text-sm text-gray-500">2023</p>
            </div>

            <div className="ml-10 border-l-4 border-green-400 pl-6 space-y-6 relative mt-6">
              <div className="absolute -left-[14px] top-0 w-5 h-5 bg-green-500 rounded-full"></div>
              <h4 className="text-lg font-semibold">Kerala State Electricity Board Limited</h4>
              <p className="text-gray-400">Kayamkulam, India</p>
              <p className="text-sm text-gray-500">2019</p>
              <ul className="mt-3 space-y-2 list-disc list-inside text-gray-300">
                <li>Gained insights into electrical equipment and operations.</li>
                <li>Studied transmission, distribution, and generation systems.</li>
                <li>Learned about electrical lines and transformers.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
