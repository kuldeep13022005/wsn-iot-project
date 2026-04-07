import { useEffect, useState } from "react";
import io from "socket.io-client";

import StatusCard from "./components/StatusCard";
import GaugePanel from "./components/GaugePanel";
import TrendChart from "./components/TrendChart";
import AlertPanel from "./components/AlertPanel";

import type  {
  SensorData,
  HistoryData,
} from "./types/SensorData";

const socket =
  io("http://localhost:5000");

export default function App() {

  const [data, setData] =
    useState<SensorData>({
      temperature: 0,
      humidity: 0,
      gas: 0,
      flame: 0,
    });

  const [history, setHistory] =
    useState<HistoryData[]>([]);

  useEffect(() => {

    socket.on(
      "sensor-data",
      (newData: SensorData) => {

        setData(newData);

        setHistory((prev) => [

          ...prev,

          {
            time:
              new Date()
                .toLocaleTimeString(),

            temperature:
              newData.temperature,

            humidity:
              newData.humidity,

            gas:
              newData.gas,
          },

        ]);
      }
    );

  }, []);

  return (

    <div className="
      p-6
      min-h-screen
      bg-slate-950
      text-white
    ">

      <h1 className="
        text-3xl
        font-bold
        mb-6
      ">
        IoT Fire & Gas Monitoring
      </h1>

      <div className="
        grid
        grid-cols-4
        gap-4
        mb-6
      ">

        <StatusCard
          title="Temperature"
          value={`${data.temperature} °C`}
          status="SAFE"
        />

        <StatusCard
          title="Humidity"
          value={`${data.humidity} %`}
          status="LOW"
        />

        <StatusCard
          title="Gas Level"
          value={`${data.gas} PPM`}
          status={
            data.gas > 400
              ? "DANGER"
              : "SAFE"
          }
        />

        <StatusCard
          title="Fire Detection"
          value={
            data.flame === 1
              ? "FIRE"
              : "NO FIRE"
          }
          status={
            data.flame === 1
              ? "DANGER"
              : "SAFE"
          }
        />

      </div>

      <div className="flex gap-6">

        <GaugePanel
          temperature={data.temperature}
          humidity={data.humidity}
          gas={data.gas}
        />

        <TrendChart
          data={history}
        />

        <AlertPanel
          flame={data.flame}
        />

      </div>

    </div>
  );
}