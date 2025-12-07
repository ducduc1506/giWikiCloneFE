interface TitleContentProps {
  title: string;
}

export default function TitleContent({ title }: TitleContentProps) {
  return (
    <div className="hidden md:flex justify-between items-center">
      <h1 className="text-white font-extrabold text-[36px]">{title}</h1>
      <div className="h-8 w-40 bg-white"></div>
    </div>
  );
}
