// Importing icons from lucide-react library
// These icons are React components

import {
  Merge,
  Scissors,
  Minimize2,
  FileImage,
  Image,
  RotateCw
} from "lucide-react";



// Importing reusable ToolCard component

import ToolCard from "../components/ToolCard";



// Importing UploadBox component

import UploadBox from "../components/UploadBox";



// export default means:
// "Make this function available as the main page"

export default function Home() {

  // Array stores multiple tool objects
  // Each object contains:
  // title
  // description
  // icon
  // href

  const tools = [

    {
      title: "Merge PDF",

      description: "Combine multiple PDF files into one document quickly.",

      // icon stores React component
      icon: <Merge size={40} />,

      // Route path
      href: "/merge-pdf"
    },



    {
      title: "Split PDF",

      description: "Separate pages from PDFs with ease.",

      icon: <Scissors size={40} />,

      href: "#"
    },



    {
      title: "Compress PDF",

      description: "Reduce PDF size without losing quality.",

      icon: <Minimize2 size={40} />,

      href: "#"
    },



    {
      title: "PDF to JPG",

      description: "Convert PDF pages into high quality images.",

      icon: <FileImage size={40} />,

      href: "#"
    },



    {
      title: "JPG to PDF",

      description: "Convert images into PDF documents instantly.",

      icon: <Image size={40} />,

      href: "#"
    },



    {
      title: "Rotate PDF",

      description: "Rotate PDF pages easily in seconds.",

      icon: <RotateCw size={40} />,

      href: "#"
    }

  ];



  // return sends UI to browser

  return (

    // Main webpage container

    <main className="min-h-screen bg-gray-100">



      {/* ================= NAVBAR ================= */}

      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">

        {/* Website Logo / Name */}

        <h1 className="text-2xl font-bold text-red-600">
          PDF Toolkit
        </h1>

        {/* Navbar Button */}

        <button className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition">
          Get Started
        </button>

      </nav>



      {/* ================= HERO SECTION ================= */}

      <section className="flex flex-col items-center justify-center text-center py-24 px-6">

        {/* Main Heading */}

        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 max-w-4xl leading-tight">
          All Your PDF Tools In One Place
        </h2>

        {/* Paragraph */}

        <p className="mt-6 text-lg text-gray-600 max-w-2xl">
          Merge, split, compress and convert PDFs easily with a fast,
          secure and modern toolkit.
        </p>

        {/* Hero Button */}

        <button className="mt-8 bg-red-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-red-700 transition">
          Start Using Tools
        </button>

      </section>



      {/* ================= UPLOAD SECTION ================= */}

      <UploadBox />



      {/* ================= TOOLS SECTION ================= */}

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-8 pb-20">

        {/* 
          tools.map() loops through every tool object
        */}

        {
          tools.map((tool, index) => (

            // Passing props into ToolCard component

            <ToolCard

              // Unique key
              key={index}

              // Tool title
              title={tool.title}

              // Tool description
              description={tool.description}

              // Tool icon
              icon={tool.icon}

              // Tool route
              href={tool.href}

            />

          ))
        }

      </section>

    </main>
  );
}