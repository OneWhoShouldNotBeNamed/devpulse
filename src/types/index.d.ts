export interface LogInput {
  level: "info" | "warn" | "error" | "debug";
  message: string;
  source: string;
  timestamp?: string;
  context?: Record<string, any>;
}
