interface Props {
  flame: number;
}

export default function AlertPanel({
  flame,
}: Props) {

  const message =
    flame === 1
      ? "Fire Detected"
      : "All Systems Normal";

  const color =
    flame === 1
      ? "bg-red-600"
      : "bg-green-600";

  return (

    <div className="
      bg-slate-900
      p-6
      rounded-xl
      w-72
    ">

      <h2 className="mb-4">
        Alert Monitor
      </h2>

      <div
        className={`
          p-4
          rounded
          ${color}
        `}
      >

        {message}

      </div>

    </div>
  );
}