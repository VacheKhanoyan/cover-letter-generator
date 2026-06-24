"use client";

import { useState, useEffect } from "react";
import { Document, Packer, Paragraph, TextRun } from "docx";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import FormInputs from "./components/FormInputs";
import AdModal from "./components/AdModal";
import Preview from "./components/Preview";
import Actions from "./components/Actions";
import { cleanCoverLetter } from "./components/utils";


pdfMake.vfs = pdfFonts?.pdfMake?.vfs;

export default function Home() {
  const [jobDescription, setJobDescription] = useState("");
  const [candidateBackground, setCandidateBackground] = useState("");
  const [recruiterName, setRecruiterName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [applicantName, setApplicantName] = useState("");
  const [tone, setTone] = useState("professional");
  const [language, setLanguage] = useState("English");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [adStep, setAdStep] = useState<"none" | "ad1" | "ad2" | "done">("none");
  const [adTimer, setAdTimer] = useState(5);
  const [copySuccess, setCopySuccess] = useState(false);
  const [downloadType, setDownloadType] = useState<"pdf" | "docx">("pdf");
  const [showDropdown, setShowDropdown] = useState(false);

  const canAccessResult = adStep === "done";

  useEffect(() => {
    if (adStep === "ad1" || adStep === "ad2") {
      const timer = setInterval(() => {
        setAdTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            if (adStep === "ad1") {
              setAdStep("ad2");
              setAdTimer(5);
            } else {
              setAdStep("done");
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [adStep]);

  const handleGenerate = () => setAdStep("ad1");

  const handleGenerateReal = async () => {
    setLoading(true);
    setResult("");
    setPreviewUrl(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription,
          candidateBackground,
          recruiterName,
          companyName,
          applicantName,
          tone,
          language,
        }),
      });

      const data = await res.json();
      setResult(data.result || "No result");
    } catch (err) {
      console.error(err);
      setResult("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (adStep === "done") {
      handleGenerateReal();
    }
  }, [adStep]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleDownloadPDF = () => {
    const cleanedText = cleanCoverLetter(result);

    const docDefinition = {
      content: [
        {
          text: cleanedText,
          fontSize: 12,
          lineHeight: 1.2,
          margin: [0, 0, 0, 10],
        },
        {
          text: "Sincerely,",
          italics: true,
          fontSize: 12,
          margin: [0, 20, 0, 0],
        },
        {
          text: applicantName || "Your Name",
          fontSize: 12,
          margin: [0, 5, 0, 0],
        },
      ],
      defaultStyle: {
        font: "Roboto",
      },
    };

    pdfMake.createPdf(docDefinition).download("cover-letter.pdf");
  };

  const handleDownloadDOCX = async () => {
    const cleanedText = cleanCoverLetter(result);
    const paragraphs = cleanedText.split("\n\n").map(
      (para) =>
        new Paragraph({
          children: [new TextRun(para)],
          spacing: { after: 200 },
        })
    );

    const doc = new Document({ sections: [{ children: paragraphs }] });
    const blob = await Packer.toBlob(doc);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "cover-letter.docx";
    link.click();
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">
        AI Cover Letter Generator
      </h1>

      <FormInputs
        recruiterName={recruiterName}
        setRecruiterName={setRecruiterName}
        companyName={companyName}
        setCompanyName={setCompanyName}
        applicantName={applicantName}
        setApplicantName={setApplicantName}
        tone={tone}
        setTone={setTone}
        language={language}
        setLanguage={setLanguage}
        jobDescription={jobDescription}
        setJobDescription={setJobDescription}
        candidateBackground={candidateBackground}
        setCandidateBackground={setCandidateBackground}
        loading={loading}
        onGenerate={handleGenerate}
      />

      <AdModal adStep={adStep} adTimer={adTimer} />

      {result && (
        <>
          <Preview
            result={result}
            previewUrl={previewUrl}
            setPreviewUrl={setPreviewUrl}
          />

          <Actions
            result={result}
            handleCopy={handleCopy}
            handleDownloadPDF={handleDownloadPDF}
            handleDownloadDOCX={handleDownloadDOCX}
            canAccessResult={canAccessResult}
            copySuccess={copySuccess}
            downloadType={downloadType}
            setDownloadType={setDownloadType}
            showDropdown={showDropdown}
            setShowDropdown={setShowDropdown}
          />
        </>
      )}
    </main>
  );
}
