/**
 * API Service for communicating with FastAPI backend
 */

const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:8000';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // ---------------- core fetch wrapper ----------------
  async makeRequest(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    const defaultOpts = {
      headers: { 'Content-Type': 'application/json' },
    };
    const finalOpts = { ...defaultOpts, ...options };

    // Let the browser set multipart headers automatically
    if (finalOpts.body instanceof FormData) {
      delete finalOpts.headers['Content-Type'];
    }

    try {
      const res = await fetch(url, finalOpts);

      if (!res.ok) {
        let msg = 'Unknown error';
        try {
          const data = await res.json();
          msg =
            data.detail ||
            data.message ||
            res.statusText ||
            `HTTP ${res.status}`;
        } catch {
          msg = res.statusText || `HTTP ${res.status}`;
        }
        const err = new Error(msg);
        err.status = res.status;
        err.detail = msg;
        err.response = { data: { detail: msg } };
        throw err;
      }
      return await res.json();
    } catch (err) {
      console.error(`API error [${endpoint}]`, err);
      if (err.detail) throw err; // already formatted
      const netErr = new Error(err.message || 'Network error');
      netErr.detail = err.message || 'Network error';
      throw netErr;
    }
  }

  // ---------------- endpoint helpers -----------------

  // Upload + parse resume
  parseResume(file) {
    const fd = new FormData();
    fd.append('file', file);
    return this.makeRequest('/parse_resume', { method: 'POST', body: fd });
  }

  // Parse job description only
  parseJobDescription(text) {
    return this.makeRequest('/parse_job_description', {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  }

  // Match two skill lists
  matchSkills(resumeSkills, jobSkills) {
    return this.makeRequest('/match_skills', {
      method: 'POST',
      body: JSON.stringify({ resume_skills: resumeSkills, job_skills: jobSkills }),
    });
  }

  // FULL analysis (resume + JD)
  analyzeComplete(resumeFile, jobDescription) {
    const fd = new FormData();
    fd.append('resume_file', resumeFile);          // UploadFile
    fd.append('job_description', jobDescription);  // plain string form field
    return this.makeRequest('/analyze', { method: 'POST', body: fd });
  }

  // Simple health ping
  healthCheck() {
    return this.makeRequest('/');
  }
}

// -------- singleton exports -----------
const apiService = new ApiService();

export const parseResume            = (f)                   => apiService.parseResume(f);
export const parseJobDescription    = (t)                   => apiService.parseJobDescription(t);
export const matchSkills            = (rSkills, jSkills)    => apiService.matchSkills(rSkills, jSkills);
export const analyzeResumeAndJob    = (file, jd)            => apiService.analyzeComplete(file, jd);
export const checkHealth            = ()                    => apiService.healthCheck();

export default apiService;
