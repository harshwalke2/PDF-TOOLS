"use client";

// Import React state
import { useState } from "react";

// Import PDFDocument from pdf-lib
import { PDFDocument } from "pdf-lib";



export default function MergePDFPage() {

  // Store uploaded files
  const [files, setFiles] = useState<File[]>([]);



  // Runs when files selected
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    // Convert FileList into array
    const selectedFiles = Array.from(
      event.target.files || []
    );

    // Save files into state
    setFiles(selectedFiles);
  };



  // Merge PDFs function
  const mergePDFs = async () => {

    // Create new empty PDF
    const mergedPdf = await PDFDocument.create();



    // Loop through uploaded files
    for (const file of files) {

      // Convert file into array buffer
      const fileBytes = await file.arrayBuffer();

      // Load PDF document
      const pdf = await PDFDocument.load(fileBytes);

      // Copy all pages
      const copiedPages = await mergedPdf.copyPages(
        pdf,
        pdf.getPageIndices()
      );



      // Add pages into merged PDF
      copiedPages.forEach((page) => {
        mergedPdf.addPage(page);
      });
    }



    // Generate final PDF bytes
    const mergedPdfFile = await mergedPdf.save();



    // Create downloadable blob
    const blob = new Blob(
      [new Uint8Array(mergedPdfFile)],
      { type: "application/pdf" }
    );



    // Create temporary URL
    const url = URL.createObjectURL(blob);



    // Create download link
    const link = document.createElement("a");

    link.href = url;

    // Download filename
    link.download = "merged.pdf";



    // Trigger automatic download
    link.click();
  };



  return (

    <main className="min-h-screen bg-gray-100 px-6 py-20">

      {/* Page Heading */}

      <h1 className="text-5xl font-bold text-center text-red-600">
        Merge PDF
      </h1>



      {/* Description */}

      <p className="mt-6 text-center text-gray-600 max-w-2xl mx-auto">
        Upload multiple PDF files and combine them into one document.
      </p>



      {/* Upload Box */}

      <div className="max-w-3xl mx-auto mt-12 bg-white p-10 rounded-3xl shadow-sm">

        {/* File Input */}

        <input
          type="file"

          // Multiple PDFs allowed
          multiple

          // Accept only PDFs
          accept=".pdf"

          // Runs when files selected
          onChange={handleFileChange}

          className="block w-full"
        />



        {/* Show uploaded files */}

        <div className="mt-8 space-y-4">

          {
            files.map((file, index) => (

              <div
                key={index}
                className="bg-gray-100 p-4 rounded-xl"
              >

                <p className="font-medium text-gray-800">
                  {file.name}
                </p>

              </div>

            ))
          }

        </div>



        {/* Merge Button */}

        <button
          onClick={mergePDFs}
          className="mt-10 w-full bg-red-600 text-white py-4 rounded-xl hover:bg-red-700 transition"
        >
          Merge & Download PDF
        </button>

      </div>

    </main>
  );
}