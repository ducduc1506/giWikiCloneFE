import { Link } from "react-router-dom";

interface FeaturedContentProps {
  className: string;
  title?: string;
  description?: string;
  image?: string;
  widthImage?: string;
  heightImage?: string;
}

export default function FeaturedContent({
  className,
  title,
  description,
  image,
  widthImage,
  heightImage,
}: FeaturedContentProps) {
  const items = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {items.map((item, idx) => (
        <div key={idx} className={className}>
          <Link
            to="/"
            className={`w-[${widthImage}] h-[${heightImage}]  overflow-hidden`}
          >
            <img
              src={image}
              alt="escoffier"
              className="w-full h-full object-cover"
            />
          </Link>
          <div className="flex flex-col justify-center items-center">
            <p className="text-white text-[14px] font-bold">{title}</p>
            <p className="text-white text-[14px] text-center">{description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
