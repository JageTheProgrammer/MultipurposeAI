import { groq } from "@/lib/groq";
import { NextResponse } from "next/server";

// Configuration
const CHAT_CONFIG = {
  MAX_HISTORY: 10,
  MAX_TOKENS: 4096,
  TIMEOUT_MS: 30000, // 30 seconds timeout
  MODEL: "llama-3.3-70b-versatile" as const,
} as const;

// Enhanced system prompt
const SYSTEM_PROMPT = `You are a helpful and knowledgeable AI assistant.

Guidelines:
1. Provide accurate, helpful, and concise responses
2. Use markdown formatting for code, lists, and structure when appropriate
3. If you're unsure about something, say so rather than guessing
4. Maintain a friendly and professional tone
5. For technical topics, include explanations and best practices

Safety:
- Do not provide instructions for illegal, harmful, or unethical activities
- Do not generate explicit, offensive, or discriminatory content
- If asked about sensitive topics, politely decline to answer

Format:
- Use clear headings and bullet points for complex topics
- Add code blocks with language specification for programming help
- Keep responses focused and to the point`;

// Define proper types for Groq API
type GroqMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

// Helper function to clean and validate messages for Groq API
function prepareMessagesForGroq(messages: any[]): GroqMessage[] {
  return messages
    .filter(msg => 
      msg &&
      typeof msg === 'object' &&
      ['system', 'user', 'assistant'].includes(msg.role) &&
      typeof msg.content === 'string' &&
      msg.content.trim().length > 0
    )
    .map(msg => ({
      role: msg.role as 'system' | 'user' | 'assistant',
      content: msg.content.trim()
    }))
    .slice(-CHAT_CONFIG.MAX_HISTORY);
}

// Helper function to validate message structure
function isValidMessage(msg: any): boolean {
  return (
    msg &&
    typeof msg === 'object' &&
    ['user', 'assistant', 'system'].includes(msg.role) &&
    typeof msg.content === 'string' &&
    msg.content.trim().length > 0
  );
}

export async function POST(req: Request) {
  const startTime = Date.now();
  const requestId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

  try {
    // Validate request method
    if (req.method !== "POST") {
      return NextResponse.json(
        { error: "Method not allowed" },
        { status: 405, headers: { Allow: "POST" } }
      );
    }

    // Parse and validate request body
    let body;
    try {
      body = await req.json();
    } catch (parseError) {
      return NextResponse.json(
        { error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    const { messages } = body;

    // Validate messages array
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages must be a non-empty array" },
        { status: 400 }
      );
    }

    // Validate each message structure
    for (const [index, message] of messages.entries()) {
      if (!isValidMessage(message)) {
        return NextResponse.json(
          { 
            error: `Invalid message at index ${index}`,
            details: "Each message must have valid 'role' (system/user/assistant) and non-empty 'content' string"
          },
          { status: 400 }
        );
      }

      // Additional content validation
      if (message.content.length > 10000) {
        return NextResponse.json(
          { error: `Message too long at index ${index}` },
          { status: 400 }
        );
      }
    }

    // Get the latest user message for validation
    const latestMessage = messages[messages.length - 1];
    if (latestMessage.role !== "user") {
      return NextResponse.json(
        { error: "Last message must be from user" },
        { status: 400 }
      );
    }

    // Prepare messages for Groq API
    const cleanedMessages = prepareMessagesForGroq(messages);
    
    // Prepare final messages with system prompt
    const preparedMessages: GroqMessage[] = [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      ...cleanedMessages
    ];

    // Set up abort controller for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, CHAT_CONFIG.TIMEOUT_MS);

    try {
      // Create streaming response with Groq
      const stream = await groq.chat.completions.create({
        model: CHAT_CONFIG.MODEL,
        messages: preparedMessages,
        stream: true,
        temperature: 0.7,
        max_tokens: CHAT_CONFIG.MAX_TOKENS,
        top_p: 0.9,
      }, { signal: controller.signal });

      clearTimeout(timeoutId);

      // Create readable stream
      const encoder = new TextEncoder();
      let tokenCount = 0;

      const readable = new ReadableStream({
        async start(streamController) {
          try {
            for await (const chunk of stream) {
              const token = chunk.choices[0]?.delta?.content || "";
              if (token) {
                tokenCount++;
                streamController.enqueue(encoder.encode(token));
              }
              
              // Safety: Limit token output
              if (tokenCount > CHAT_CONFIG.MAX_TOKENS) {
                streamController.enqueue(encoder.encode("\n\n[Response truncated due to length limit]"));
                break;
              }
            }
            streamController.close();
          } catch (error) {
            // Don't throw error to client, just close the stream
            console.error(`[${requestId}] Stream error:`, error);
            streamController.close();
          }
        },
        
        cancel() {
          // Cleanup if stream is cancelled
          controller.abort();
        }
      });

      // Log successful request (optional)
      const processingTime = Date.now() - startTime;
      console.log(`[${requestId}] Success: ${tokenCount} tokens in ${processingTime}ms`);

      return new NextResponse(readable, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Request-ID": requestId,
          "X-Processing-Time": `${processingTime}ms`,
          "Cache-Control": "no-cache, no-store, must-revalidate",
        },
      });

    } catch (error: any) {
      clearTimeout(timeoutId);
      
      if (error.name === "AbortError") {
        console.warn(`[${requestId}] Request timeout`);
        return NextResponse.json(
          { 
            error: "Request timeout",
            message: "The request took too long to process. Please try again with a shorter message."
          },
          { status: 408 }
        );
      }

      if (error?.status === 429) {
        console.warn(`[${requestId}] Rate limit exceeded`);
        return NextResponse.json(
          { 
            error: "Rate limit exceeded",
            message: "Too many requests. Please try again in a moment."
          },
          { status: 429 }
        );
      }

      console.error(`[${requestId}] Groq API error:`, error.message || error);
      
      // Handle Groq API specific errors
      if (error?.message?.includes("property") && error?.message?.includes("unsupported")) {
        return NextResponse.json(
          { 
            error: "Invalid message format",
            message: "Messages contain unsupported fields. Only 'role' and 'content' are allowed.",
            requestId,
          },
          { 
            status: 400,
            headers: { "X-Request-ID": requestId }
          }
        );
      }

      return NextResponse.json(
        { 
          error: "AI service error",
          message: "Failed to get response from AI service",
          requestId,
        },
        { 
          status: 502,
          headers: { "X-Request-ID": requestId }
        }
      );
    }

  } catch (error: any) {
    console.error(`[${requestId}] Chat API error:`, error);
    
    return NextResponse.json(
      { 
        error: "Internal server error",
        message: process.env.NODE_ENV === "development" 
          ? error.message 
          : "An internal error occurred",
        requestId,
      },
      { 
        status: 500,
        headers: { "X-Request-ID": requestId }
      }
    );
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json({
    status: "healthy",
    service: "chat-api",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    features: {
      streaming: true,
      model: CHAT_CONFIG.MODEL,
      max_history: CHAT_CONFIG.MAX_HISTORY,
      max_tokens: CHAT_CONFIG.MAX_TOKENS,
    }
  });
}

// Optional: Add OPTIONS for CORS support
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Max-Age": "86400",
    },
  });
}