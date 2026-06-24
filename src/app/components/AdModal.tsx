import React from "react";

interface AdModalProps {
  adStep: "none" | "ad1" | "ad2" | "done";
  adTimer: number;
}

const AdModal: React.FC<AdModalProps> = ({ adStep, adTimer }) => {
  if (adStep !== "ad1" && adStep !== "ad2") return null;

  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg max-w-md w-full text-center">
        <h2 className="text-xl font-semibold mb-4">
          {adStep === "ad1" ? "Watch Ad 1 of 2" : "Watch Ad 2 of 2"}
        </h2>
        <div className="mb-4 h-32 bg-gray-200 rounded flex items-center justify-center text-gray-600">
          This is a fake ad placeholder
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Please wait {adTimer} seconds...
        </p>
      </div>
    </div>
  );
};

export default AdModal;
