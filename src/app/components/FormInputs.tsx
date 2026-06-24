import React from "react";

interface FormInputsProps {
  recruiterName: string;
  setRecruiterName: (val: string) => void;
  companyName: string;
  setCompanyName: (val: string) => void;
  applicantName: string;
  setApplicantName: (val: string) => void;
  tone: string;
  setTone: (val: string) => void;
  language: string;
  setLanguage: (val: string) => void;
  jobDescription: string;
  setJobDescription: (val: string) => void;
  candidateBackground: string;
  setCandidateBackground: (val: string) => void;
  loading: boolean;
  onGenerate: () => void;
}

const FormInputs: React.FC<FormInputsProps> = ({
  recruiterName,
  setRecruiterName,
  companyName,
  setCompanyName,
  applicantName,
  setApplicantName,
  tone,
  setTone,
  language,
  setLanguage,
  jobDescription,
  setJobDescription,
  candidateBackground,
  setCandidateBackground,
  loading,
  onGenerate,
}) => {
  return (
    <div className="grid gap-4 mb-6">
      <div>
        <label className="block mb-1 font-medium">Recruiter&apos;s Name</label>
        <input
          value={recruiterName}
          onChange={(e) => setRecruiterName(e.target.value)}
          className="w-full border rounded p-2"
          placeholder="e.g. Anna Smith"
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Company Name</label>
        <input
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="w-full border rounded p-2"
          placeholder="e.g. Acme Corp"
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Your Name</label>
        <input
          value={applicantName}
          onChange={(e) => setApplicantName(e.target.value)}
          className="w-full border rounded p-2"
          placeholder="e.g. Vache"
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Tone</label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="professional">Professional</option>
          <option value="friendly">Friendly</option>
          <option value="confident">Confident</option>
          <option value="passionate">Passionate</option>
          <option value="minimalist">Minimalist</option>
          <option value="creative">Creative</option>
          <option value="empathetic">Warm & Empathetic</option>
        </select>
      </div>
      <div>
        <label className="block mb-1 font-medium">Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="English">English</option>
          <option value="Russian">Russian</option>
          <option value="Spanish">Spanish</option>
          <option value="French">French</option>
          <option value="German">German</option>
        </select>
      </div>
      <div>
        <label className="block mb-1 font-medium">Job Description</label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          className="w-full border rounded p-2"
          rows={4}
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">Your Background</label>
        <textarea
          value={candidateBackground}
          onChange={(e) => setCandidateBackground(e.target.value)}
          className="w-full border rounded p-2"
          rows={4}
        />
      </div>
      <button
        onClick={onGenerate}
        disabled={loading}
        className="bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Cover Letter"}
      </button>
    </div>
  );
};

export default FormInputs;
