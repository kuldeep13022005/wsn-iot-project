import {
  CircularProgressbar,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

interface Props {
  temperature: number;
  humidity: number;
  gas: number;
}

function Gauge({
  label,
  value,
}: {
  label: string;
  value: number;
}) {

  return (

    <div className="w-32">

      <CircularProgressbar
        value={value}
        maxValue={100}
        text={`${value}`}
      />

      <p className="text-center mt-2">
        {label}
      </p>

    </div>
  );
}

export default function GaugePanel({
  temperature,
  humidity,
  gas,
}: Props) {

  return (

    <div className="
      bg-slate-900
      p-6
      rounded-xl
      flex
      gap-10
    ">

      <Gauge
        label="Temperature"
        value={temperature}
      />

      <Gauge
        label="Humidity"
        value={humidity}
      />

      <Gauge
        label="Air Quality"
        value={gas}
      />

    </div>
  );
}