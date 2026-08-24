import Image from "next/image";

interface PictogramaProps {
  id: number;
  label: string;
}

export default function Pictograma({ id, label }: PictogramaProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <Image
        src={`https://static.arasaac.org/pictograms/${id}/${id}_500.png`}
        alt={label}
        width={80}
        height={80}
        className="object-contain"
      />
      <span className="text-xs text-gray-500 text-center leading-tight max-w-[100px]">
        {label}
      </span>
    </div>
  );
}
