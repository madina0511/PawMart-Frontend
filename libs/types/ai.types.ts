export interface IAiResponse {
  askAI: {
    answer: string;
    sessionId: string;
  };
}

export interface IMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
