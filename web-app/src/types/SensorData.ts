export interface SensorData {
  temperature: number;
  humidity: number;
  gas: number;
  flame: number;
}

export interface HistoryData {
  time: string;
  temperature: number;
  humidity: number;
  gas: number;
}