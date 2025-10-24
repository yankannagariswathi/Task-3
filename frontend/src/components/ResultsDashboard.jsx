import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import SkillMatchChart from './SkillMatchChart';
import SkillsList from './SkillsList';
import RecommendationsList from './RecommendationsList';

const ResultsDashboard = ({ data, onNewAnalysis }) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');

  const {
    analysis: {
      overall_match,
      matched_skills,
      missing_skills,
      partial_matches,
      recommendations
    },
    resume: { skills: resumeSkills },
    job: { skills: jobSkills }
  } = data;

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'skills', name: 'Skills Analysis', icon: '🎯' },
    { id: 'recommendations', name: 'Recommendations', icon: '💡' }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md p-6 mb-8 transition-colors`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Analysis Results
            </h2>
            <p className={`mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Skill matching completed successfully
            </p>
          </div>
          <button
            onClick={onNewAnalysis}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            New Analysis
          </button>
        </div>
      </div>

      {/* Overall Match Score */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-md p-8 mb-8 text-white">
        <div className="text-center">
          <div className="text-6xl font-bold mb-2">{overall_match}%</div>
          <p className="text-xl opacity-90">Overall Skill Match</p>
          <div className="mt-4 flex justify-center space-x-8">
            <div className="text-center">
              <div className="text-2xl font-semibold">{matched_skills.length}</div>
              <p className="text-sm opacity-75">Matched Skills</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold">{missing_skills.length}</div>
              <p className="text-sm opacity-75">Missing Skills</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold">{partial_matches.length}</div>
              <p className="text-sm opacity-75">Partial Matches</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md mb-8 transition-colors`}>
        <div className={`border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <nav className="-mb-px flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : `border-transparent ${isDark ? 'text-gray-400 hover:text-gray-200 hover:border-gray-600' : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'}`
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <OverviewTab 
              data={data}
              overall_match={overall_match}
              matched_skills={matched_skills}
              missing_skills={missing_skills}
              partial_matches={partial_matches}
              isDark={isDark}
            />
          )}

          {activeTab === 'skills' && (
            <SkillsTab
              resumeSkills={resumeSkills}
              jobSkills={jobSkills}
              matched_skills={matched_skills}
              missing_skills={missing_skills}
              partial_matches={partial_matches}
            />
          )}

          {activeTab === 'recommendations' && (
            <RecommendationsList recommendations={recommendations} />
          )}
        </div>
      </div>
    </div>
  );
};

const OverviewTab = ({ data, overall_match, matched_skills, missing_skills, partial_matches, isDark }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div>
      <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
        Skill Match Visualization
      </h3>
      <SkillMatchChart 
        matched={matched_skills.length}
        missing={missing_skills.length}
        partial={partial_matches.length}
      />
    </div>

    <div className="space-y-6">
      <div className={`border rounded-lg p-4 ${
        isDark 
          ? 'bg-green-900/30 border-green-800' 
          : 'bg-green-50 border-green-200'
      }`}>
        <h4 className={`font-medium mb-2 ${
          isDark ? 'text-green-300' : 'text-green-800'
        }`}>
          ✅ Matched Skills ({matched_skills.length})
        </h4>
        <div className="flex flex-wrap gap-2">
          {matched_skills.slice(0, 6).map((skill, index) => (
            <span key={index} className={`px-2 py-1 text-sm rounded-full ${
              isDark 
                ? 'bg-green-800 text-green-200' 
                : 'bg-green-100 text-green-800'
            }`}>
              {skill}
            </span>
          ))}
          {matched_skills.length > 6 && (
            <span className={`px-2 py-1 text-sm rounded-full ${
              isDark 
                ? 'bg-green-800 text-green-200' 
                : 'bg-green-100 text-green-800'
            }`}>
              +{matched_skills.length - 6} more
            </span>
          )}
        </div>
      </div>

      <div className={`border rounded-lg p-4 ${
        isDark 
          ? 'bg-red-900/30 border-red-800' 
          : 'bg-red-50 border-red-200'
      }`}>
        <h4 className={`font-medium mb-2 ${
          isDark ? 'text-red-300' : 'text-red-800'
        }`}>
          ❌ Missing Skills ({missing_skills.length})
        </h4>
        <div className="flex flex-wrap gap-2">
          {missing_skills.slice(0, 6).map((skill, index) => (
            <span key={index} className={`px-2 py-1 text-sm rounded-full ${
              isDark 
                ? 'bg-red-800 text-red-200' 
                : 'bg-red-100 text-red-800'
            }`}>
              {skill}
            </span>
          ))}
          {missing_skills.length > 6 && (
            <span className={`px-2 py-1 text-sm rounded-full ${
              isDark 
                ? 'bg-red-800 text-red-200' 
                : 'bg-red-100 text-red-800'
            }`}>
              +{missing_skills.length - 6} more
            </span>
          )}
        </div>
      </div>

      {partial_matches.length > 0 && (
        <div className={`border rounded-lg p-4 ${
          isDark 
            ? 'bg-yellow-900/30 border-yellow-800' 
            : 'bg-yellow-50 border-yellow-200'
        }`}>
          <h4 className={`font-medium mb-2 ${
            isDark ? 'text-yellow-300' : 'text-yellow-800'
          }`}>
            ⚡ Partial Matches ({partial_matches.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {partial_matches.slice(0, 6).map((skill, index) => (
              <span key={index} className={`px-2 py-1 text-sm rounded-full ${
                isDark 
                  ? 'bg-yellow-800 text-yellow-200' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

const SkillsTab = ({ resumeSkills, jobSkills, matched_skills, missing_skills, partial_matches }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <SkillsList
      title="Your Resume Skills"
      skills={resumeSkills}
      matchedSkills={matched_skills}
      partialMatches={partial_matches}
    />
    <SkillsList
      title="Job Requirements"
      skills={jobSkills}
      matchedSkills={matched_skills}
      missingSkills={missing_skills}
      partialMatches={partial_matches}
      showStatus={true}
    />
  </div>
);

export default ResultsDashboard;
