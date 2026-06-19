import { useState, useRef, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  IconButton,
  Paper,
  Avatar,
  CircularProgress,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";
import { useMutation, useReactiveVar } from "@apollo/client/react";
import { ASK_AI } from "@/libs/mutations/ai.mutations";
import { userVar } from "@/apollo/store";
import { IMessage, IAiResponse } from "@/libs/types/ai.types";

const suggestedQuestions = [
  "🐶 Which dog breed is best for apartments?",
  "🍖 Recommend food for my 3-year-old cat",
  "🐠 How to set up a fish aquarium?",
  "💊 My pet seems sick, what should I do?",
];

export default function AiChatContent() {
  const user = useReactiveVar(userVar);
  const [messages, setMessages] = useState<IMessage[]>([
    {
      role: "assistant",
      content:
        "🐾 Hello! I am PawMart AI Assistant. I can help you with pet care advice, product recommendations, and finding your perfect pet companion. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [askAI] = useMutation<IAiResponse>(ASK_AI);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (question?: string) => {
    const text = question ?? input.trim();
    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text, timestamp: new Date() },
    ]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await askAI({
        variables: {
          askAiInput: { question: text, sessionId: sessionId ?? undefined },
        },
      });

      const result = data as IAiResponse | undefined;
      if (result?.askAI) {
        setSessionId(result.askAI.sessionId);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: result.askAI.answer,
            timestamp: new Date(),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "❌ Sorry, something went wrong. Please try again.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ backgroundColor: "#F8F9FA", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: "#1A1A2E" }}>
            🐾 PawMart AI Assistant
          </Typography>
          <Typography variant="body1" sx={{ color: "#888", mt: 1 }}>
            Ask anything about pet care, products, and adoption
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            border: "1px solid #E0E0E0",
            overflow: "hidden",
            backgroundColor: "#fff",
          }}>
          <Box sx={{ height: 480, overflowY: "auto", p: 3 }}>
            {messages.map((msg, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  gap: 2,
                  mb: 3,
                  flexDirection: msg.role === "user" ? "row-reverse" : "row",
                }}>
                <Avatar
                  sx={{
                    backgroundColor:
                      msg.role === "assistant" ? "#1976D2" : "#FF6B35",
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                  }}>
                  {msg.role === "assistant" ? (
                    <SmartToyIcon sx={{ fontSize: 20 }} />
                  ) : (
                    <PersonIcon sx={{ fontSize: 20 }} />
                  )}
                </Avatar>
                <Box
                  sx={{
                    maxWidth: "75%",
                    backgroundColor:
                      msg.role === "assistant" ? "#F0F7FF" : "#1976D2",
                    color: msg.role === "assistant" ? "#1A1A2E" : "#fff",
                    borderRadius:
                      msg.role === "assistant"
                        ? "4px 16px 16px 16px"
                        : "16px 4px 16px 16px",
                    p: 2,
                  }}>
                  <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                    {msg.content}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ opacity: 0.6, mt: 0.5, display: "block" }}>
                    {new Date(msg.timestamp).toLocaleTimeString("ko-KR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Typography>
                </Box>
              </Box>
            ))}

            {loading && (
              <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                <Avatar
                  sx={{ backgroundColor: "#1976D2", width: 36, height: 36 }}>
                  <SmartToyIcon sx={{ fontSize: 20 }} />
                </Avatar>
                <Box
                  sx={{
                    backgroundColor: "#F0F7FF",
                    borderRadius: "4px 16px 16px 16px",
                    p: 2,
                  }}>
                  <CircularProgress size={20} />
                </Box>
              </Box>
            )}
            <div ref={bottomRef} />
          </Box>

          {messages.length === 1 && (
            <Box
              sx={{ px: 3, pb: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
              {suggestedQuestions.map((q) => (
                <Box
                  key={q}
                  onClick={() => handleSend(q)}
                  sx={{
                    border: "1px solid #E0E0E0",
                    borderRadius: 3,
                    px: 2,
                    py: 1,
                    cursor: "pointer",
                    fontSize: 13,
                    color: "#555",
                    "&:hover": {
                      backgroundColor: "#F0F7FF",
                      borderColor: "#1976D2",
                      color: "#1976D2",
                    },
                    transition: "all 0.2s",
                  }}>
                  {q}
                </Box>
              ))}
            </Box>
          )}

          <Box
            sx={{
              p: 2,
              borderTop: "1px solid #F0F0F0",
              display: "flex",
              gap: 1,
            }}>
            <TextField
              fullWidth
              placeholder="Ask about pet care, products, or adoption..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              size="small"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
            />
            <IconButton
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              sx={{
                backgroundColor: "#1976D2",
                color: "#fff",
                borderRadius: 2,
                "&:hover": { backgroundColor: "#1565C0" },
                "&:disabled": { backgroundColor: "#E0E0E0" },
              }}>
              <SendIcon />
            </IconButton>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
