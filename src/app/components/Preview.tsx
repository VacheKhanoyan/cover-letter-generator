import React, { useRef, useEffect } from "react";
import { toPng } from "html-to-image";

interface PreviewProps {
  result: string;
  previewUrl: string | null;
  setPreviewUrl: (url: string) => void;
}

const Preview: React.FC<PreviewProps> = ({
  result,
  previewUrl,
  setPreviewUrl,
}) => {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!result || !previewRef.current) return;

    previewRef.current.style.visibility = "visible";
    previewRef.current.style.position = "static";

    requestAnimationFrame(() => {
      toPng(previewRef.current!)
        .then((dataUrl) => {
          setPreviewUrl(dataUrl);
          previewRef.current!.style.visibility = "hidden";
          previewRef.current!.style.position = "absolute";
          previewRef.current!.style.top = "-9999px";
          previewRef.current!.style.left = "-9999px";
        })
        .catch((err) => console.error("Image render failed:", err));
    });
  }, [result, setPreviewUrl]);

  return (
    <div className="mt-10 border-t pt-6">
      <h2 className="text-2xl font-semibold mb-4 text-center">Preview</h2>

      <div
        ref={previewRef}
        style={{
          visibility: "hidden",
          position: "absolute",
          top: "-9999px",
          left: "-9999px",
          backgroundColor: "#fff",
          color: "#000",
          padding: "24px",
          width: "600px",
          fontFamily: "Arial, sans-serif",
          fontSize: "14px",
          whiteSpace: "pre-wrap",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        {result}
      </div>

      {previewUrl && (
        <div className="bg-white p-4 shadow-md rounded border max-w-2xl mx-auto mb-6">
          <img
            src={previewUrl}
            alt="Cover Letter Preview"
            className="w-full h-auto pointer-events-none select-none"
          />
        </div>
      )}
    </div>
  );
};

export default Preview;
