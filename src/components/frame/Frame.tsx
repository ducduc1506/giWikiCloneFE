interface FrameProps {
  children?: React.ReactNode;
  title: string;
}

export default function Frame({ children, title }: FrameProps) {
  return (
    <section className="w-full flex flex-col gap-1 p-1 border-[3px] border-borderHome rounded bg-bgFrame justify-center items-center">
      <div className="w-full bg-borderHome p-1 rounded text-center">
        <h1 className="text-[24px] font-extrabold">{title}</h1>
      </div>
      {children}
    </section>
  );
}
