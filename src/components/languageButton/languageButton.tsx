interface LanguageButtonProps {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  currentLang: string;
}

export default function LanguageButton({
  onClick,
  currentLang,
}: LanguageButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-gray-800 text-white rounded"
    >
      {currentLang === "vi" ? "EN" : "VI"}
    </button>
  );
}
