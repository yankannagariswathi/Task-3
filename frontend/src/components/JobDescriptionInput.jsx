import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const JobDescriptionInput = ({ value, onChange }) => {
  const { isDark } = useTheme();
  const [charCount, setCharCount] = useState(value.length);
  const maxChars = 5000;

  const handleChange = (e) => {
    const text = e.target.value;
    if (text.length <= maxChars) {
      onChange(text);
      setCharCount(text.length);
    }
  };

  const sampleJobs = [
    {
      title: "Senior Software Engineer",
      description: `We are looking for a Senior Software Engineer with 5+ years of experience in full-stack development.

Required Skills:
- JavaScript, TypeScript
- React, Node.js
- PostgreSQL, MongoDB  
- AWS, Docker
- REST APIs, GraphQL
- Git, CI/CD
- Agile development

Preferred Skills:
- Microservices architecture
- Testing frameworks (Jest, Cypress)
- Leadership experience

Responsibilities:
- Design and develop scalable web applications
- Mentor junior developers
- Collaborate with product teams
- Code reviews and technical documentation`
    },
    {
      title: "Data Scientist",
      description: `Join our data science team to build ML models and drive insights.

Required Skills:
- Python, R
- Machine Learning, Deep Learning
- TensorFlow, PyTorch, Scikit-learn
- Pandas, NumPy
- SQL, NoSQL databases
- Statistics, Mathematics
- Data visualization (Tableau, Power BI)

Preferred Skills:
- MLOps, Docker
- Cloud platforms (AWS, GCP)
- Natural Language Processing
- Computer Vision

Responsibilities:
- Develop predictive models
- Analyze large datasets
- Present findings to stakeholders
- Deploy ML models to production`
    }
  ];

  const loadSample = (sample) => {
    onChange(sample.description);
    setCharCount(sample.description.length);
  };

  return (
    <div
      className={`rounded-2xl p-8 transition-all duration-300 ${
        isDark ? 'bg-gray-800 shadow-blue-900/40' : 'bg-white shadow-2xl'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-lg font-semibold transition-colors ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Job Description
        </h3>
        <div className={`text-sm transition-colors ${
          isDark ? 'text-gray-400' : 'text-gray-500'
        }`}>
          {charCount}/{maxChars} characters
        </div>
      </div>

      <div className="space-y-4">
        <textarea
          value={value}
          onChange={handleChange}
          placeholder="Paste the job description here... Include requirements, responsibilities, and preferred qualifications for best results."
          className={`w-full h-64 p-4 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm transition-colors ${
            isDark
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
          }`}
          style={{ minHeight: '256px' }}
        />

        <div className="flex flex-wrap gap-2">
          <span className={`text-sm transition-colors ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Sample jobs:
          </span>
          {sampleJobs.map((job, index) => (
            <button
              key={index}
              onClick={() => loadSample(job)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                isDark
                  ? 'bg-blue-900 text-blue-300 hover:bg-blue-800'
                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              }`}
            >
              {job.title}
            </button>
          ))}
        </div>

        {value.trim() && (
          <div className={`p-3 rounded-lg transition-colors ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <div className={`flex items-center text-sm transition-colors ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Job description ready for analysis
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDescriptionInput;
