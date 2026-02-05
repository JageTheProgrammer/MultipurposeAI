import { NextResponse } from "next/server";
import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN!,
});

interface ImageRequestBody {
  prompt: string;
}

interface ImageResponseBody {
  image?: string; // base64 data URL
  error?: string;
}

export async function POST(req: Request) {
  try {
    const body: ImageRequestBody = await req.json();

    if (!body.prompt?.trim()) {
      return NextResponse.json({ error: "Prompt cannot be empty" } as ImageResponseBody, { status: 400 });
    }

    // Run the Replicate model
    const output = await replicate.run("google/imagen-4", { input: { prompt: body.prompt } });

    let imageUrl: string | undefined;

    if (output instanceof ReadableStream) {
      // Convert stream to Uint8Array
      const reader = output.getReader();
      const chunks: ArrayBuffer[] = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) chunks.push(value.buffer); // <-- convert to ArrayBuffer
      }

      // Concatenate all chunks into one ArrayBuffer
      let totalLength = 0;
      chunks.forEach((c) => (totalLength += c.byteLength));
      const combined = new Uint8Array(totalLength);
      let offset = 0;
      for (const c of chunks) {
        combined.set(new Uint8Array(c), offset);
        offset += c.byteLength;
      }

      // Convert to Base64
      const base64 = Buffer.from(combined).toString("base64");
      imageUrl = `data:image/png;base64,${base64}`;
    } else if (Array.isArray(output)) {
      imageUrl = output[0];
    } else if (typeof output === "object" && output !== null && "output" in output) {
      imageUrl = (output as any).output?.[0];
    } else if (typeof output === "string") {
      imageUrl = output;
    }

    if (!imageUrl) {
      console.error("Replicate returned invalid output:", output);
      return NextResponse.json({ error: "No image returned from Replicate" }, { status: 500 });
    }

    return NextResponse.json({ image: imageUrl } as ImageResponseBody);
  } catch (err: any) {
    console.error("Error generating image:", err);
    return NextResponse.json({ error: err.message || "Failed to generate image" } as ImageResponseBody, { status: 500 });
  }
}
