import Link from "next/link";



// Type defines structure of props

type ToolCardProps = {

  // title must be string
  title: string;

  // description must be string
  description: string;

  // icon can contain React element
  icon: React.ReactNode;

  // href stores page route
  href: string;
};



// Reusable ToolCard component

export default function ToolCard({

  // receiving props
  title,
  description,
  icon,
  href

}: ToolCardProps) {

  return (

    // Link component handles navigation
    // href decides which page opens

    <Link href={href}>

      <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer">

        {/* Icon */}
        <div className="text-red-600 mb-5">
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-800">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-gray-600">
          {description}
        </p>

      </div>

    </Link>

  );
}