import React, { useEffect, useRef } from "react";

interface ActionsProps {
  result: string;
  handleCopy: () => void;
  handleDownloadPDF: () => void;
  handleDownloadDOCX: () => void;
  canAccessResult: boolean;
  copySuccess: boolean;
  downloadType: "pdf" | "docx";
  setDownloadType: (type: "pdf" | "docx") => void;
  showDropdown: boolean;
  setShowDropdown: (show: boolean) => void;
}

const Actions: React.FC<ActionsProps> = ({
  handleCopy,
  handleDownloadPDF,
  handleDownloadDOCX,
  canAccessResult,
  copySuccess,
  downloadType,
  setDownloadType,
  showDropdown,
  setShowDropdown,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setShowDropdown]);

  return (
    <div className="flex flex-wrap gap-4 justify-center mt-6 relative">
      <button
        onClick={handleCopy}
        disabled={!canAccessResult}
        className={`px-4 py-2 rounded text-white ${
          copySuccess ? "bg-gray-700" : "bg-gray-800 hover:bg-gray-900"
        } transition disabled:opacity-50`}
      >
        {copySuccess ? "Copied!" : "Copy"}
      </button>

      <div
        ref={dropdownRef}
        className="relative inline-flex rounded-md shadow-sm"
      >
        <button
          disabled={!canAccessResult}
          onClick={() =>
            downloadType === "pdf" ? handleDownloadPDF() : handleDownloadDOCX()
          }
          className="bg-green-600 text-white px-4 py-2 rounded-l hover:bg-green-700 transition disabled:opacity-50"
        >
          Download as {downloadType.toUpperCase()}
        </button>
        <button
          disabled={!canAccessResult}
          onClick={() => setShowDropdown(!showDropdown)}
          className="bg-green-700 text-white px-2 py-2 rounded-r hover:bg-green-800 transition disabled:opacity-50"
        >
          ▼
        </button>

        {showDropdown && (
          <div className="absolute z-20 right-0 bottom-full mb-2 w-40 bg-white border border-gray-200 rounded shadow-md">
            <button
              onClick={() => {
                setDownloadType("pdf");
                setShowDropdown(false);
                handleDownloadPDF();
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              Download as PDF
            </button>
            <button
              onClick={() => {
                setDownloadType("docx");
                setShowDropdown(false);
                handleDownloadDOCX();
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              Download as DOCX
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Actions;
