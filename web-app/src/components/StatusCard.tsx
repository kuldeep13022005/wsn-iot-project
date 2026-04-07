interface Props {
  title: string;
  value: string;
  status: "SAFE" | "LOW" | "DANGER";
}

export default function StatusCard({
  title,
  value,
  status,
}: Props) {

  const color =
    status === "SAFE"
      ? "bg-green-600"
      : status === "LOW"
      ? "bg-yellow-500"
      : "bg-red-600";

  return (

    <div className="
      bg-slate-900
      p-4
      rounded-xl
      shadow
      flex
      flex-col
      gap-2
    ">

      <h3 className="text-sm text-gray-400">
        {title}
      </h3>

      <h1 className="text-2xl font-bold">
        {value}
      </h1>

      <span
        className={`
          px-2
          py-1
          rounded
          text-sm
          w-fit
          ${color}
        `}
      >
        {status}
      </span>

    </div>
  );
}