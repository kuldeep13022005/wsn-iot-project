import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type { HistoryData } from "../types/SensorData";

interface Props {
  data: HistoryData[];
}

export default function TrendChart({
  data,
}: Props) {

  return (

    <div className="
      bg-slate-900
      p-6
      rounded-xl
      w-full
      h-80
    ">

      <h2 className="mb-4">
        Trend Analysis
      </h2>

      <ResponsiveContainer
        width="100%"
        height="100%"
      >

        <LineChart data={data}>

          <XAxis dataKey="time" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="temperature"
          />

          <Line
            type="monotone"
            dataKey="humidity"
          />

          <Line
            type="monotone"
            dataKey="gas"
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}