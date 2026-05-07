"use client";

// Import useState hook
import { useState } from "react";

// Import icons
import {
  Upload,
  FileText,
  Trash2
} from "lucide-react";



export default function UploadBox() {

  // Stores selected file
  const [selectedFile, setSelectedFile] = useState<File | null>(null);



  // Runs when user selects file
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    // Get selected file
    const file = event.target.files?.[0];

    // Save file into state
    if (file) {
      setSelectedFile(file);
    }
  };



  // Remove selected file
  const removeFile = () => {
    setSelectedFile(null);
  };



  return (

    <section className="px-8 pb-20">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-10 shadow-sm border-2 border-dashed border-gray-300 text-center">

        {/* Upload Icon */}

        <div className="flex justify-center text-red-600">

          <Upload size={60} />

        </div>



        {/* Heading */}

        <h2 className="mt-6 text-3xl font-bold text-gray-800">
          Upload Your PDF
        </h2>



        {/* Description */}

        <p className="mt-4 text-gray-500">
          Drag & drop your PDF file here or browse from device
        </p>



        {/* Hidden File Input */}

        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="hidden"
          id="pdfUpload"
        />



        {/* Upload Button */}

        <label
          htmlFor="pdfUpload"
          className="inline-block mt-8 bg-red-600 text-white px-8 py-4 rounded-xl cursor-pointer hover:bg-red-700 transition"
        >
          Browse PDF
        </label>



        {/* Show selected file */}

        {
          selectedFile && (

            <div className="mt-10 bg-gray-100 rounded-2xl p-6 text-left">

              {/* File Row */}

              <div className="flex items-center justify-between">

                {/* File Details */}

                <div className="flex items-center gap-4">

                  {/* File Icon */}

                  <div className="text-red-600">
                    <FileText size={40} />
                  </div>



                  {/* File Information */}

                  <div>

                    {/* File Name */}

                    <p className="font-semibold text-gray-800">
                      {selectedFile.name}
                    </p>

                    {/* File Size */}

                    <p className="text-sm text-gray-500">

                      {
                        (
                          selectedFile.size / 1024 / 1024
                        ).toFixed(2)
                      }

                      {" "}MB
                    </p>

                  </div>

                </div>



                {/* Remove Button */}

                <button
                  onClick={removeFile}
                  className="text-red-600 hover:text-red-700 transition"
                >
                  <Trash2 size={24} />
                </button>

              </div>

            </div>

          )
        }

      </div>

    </section>
  );
}