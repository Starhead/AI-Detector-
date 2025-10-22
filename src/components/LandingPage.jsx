import React, { useRef, useState } from "react";

function LandingPage() {
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [fileType, setFileType] = useState(null);

  const handleImageUpload = () => {
    imageInputRef.current.click();
  };

  const handleVideoUpload = () => {
    videoInputRef.current.click();
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setPreview(fileURL);
      setFileType(type);
    }
  };

  const handleProcess = () => {
    alert("Processing...");
  };

  return (
    <div
      className="relative h-screen bg-cover bg-center flex flex-col items-center justify-center text-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1950&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <div className="relative z-10 space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold max-w-5xl mx-auto leading-relaxed">
          Instantly analyze any picture or video to detect if it was created or
          modified using Artificial Intelligence. Upload your media and let's do
          the investigation.
        </h1>

        <p className="text-lg md:text-xl">
          Upload an image or video file to get started with the AI detection
          process.
        </p>

        {/* Upload buttons */}
        <div className="space-x-4">
          <button
            onClick={handleImageUpload}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white font-semibold transition"
          >
            Upload Picture
          </button>

          <button
            onClick={handleVideoUpload}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-white font-semibold transition"
          >
            Upload Video
          </button>
        </div>

        {/* Preview Section */}
        {preview && (
          <div className="mt-6 flex justify-center">
            {fileType === "image" ? (
              <img
                src={preview}
                alt="Preview"
                className="w-84 h-40 object-cover rounded-lg shadow-lg border border-gray-300"
              />
            ) : (
              <video
                src={preview}
                controls
                className="w-72 h-44 rounded-lg shadow-lg border border-gray-300"
              />
            )}
          </div>
        )}

        {/* Process Button */}
        <button
          onClick={handleProcess}
          disabled={!preview}
          className={`px-6 py-3 rounded-lg font-semibold transition ${
            preview
              ? "bg-purple-600 hover:bg-purple-700 text-white cursor-pointer"
              : "bg-gray-500 text-gray-300 cursor-not-allowed"
          }`}
        >
          Process
        </button>

        {/* Hidden inputs */}
        <input
          type="file"
          accept="image/*"
          ref={imageInputRef}
          className="hidden"
          onChange={(e) => handleFileChange(e, "image")}
        />
        <input
          type="file"
          accept="video/*"
          ref={videoInputRef}
          className="hidden"
          onChange={(e) => handleFileChange(e, "video")}
        />
      </div>
    </div>
  );
}

export default LandingPage;
