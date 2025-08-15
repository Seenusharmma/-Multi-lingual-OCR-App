import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [file, setFile] = useState(null);
  const [lang, setLang] = useState("eng");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file");

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("lang", lang);

    try {
      const res = await axios.post("https://multi-lingual-ocr-app-1.onrender.com/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setText(res.data.text);
    } catch (err) {
      alert("OCR failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🌐 Multi-lingual OCR App
        </h1>

        {/* File Upload */}
        <label className="block mb-4">
          <span className="text-gray-700 font-medium">Upload Document</span>
          <input
            type="file"
            className="mt-2 block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        {/* Language Selection */}
        <label className="block mb-4">
          <span className="text-gray-700 font-medium">Select Language</span>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="mt-2 block w-full border border-gray-300 rounded-lg p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          >
            <option value="eng">English</option>
            <option value="hin">Hindi</option>
            <option value="tam">Tamil</option>
            <option value="ben">Bengali</option>
          </select>
        </label>

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className={`w-full py-2 px-4 rounded-lg text-white font-semibold transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:ring-blue-300"
          }`}
        >
          {loading ? "Processing..." : "Upload & Extract"}
        </button>

        {/* OCR Result */}
        {text && (
          <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h2 className="font-semibold text-gray-800 mb-2">
              📄 Extracted Text:
            </h2>
            <pre className="whitespace-pre-wrap text-gray-700">{text}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
