export async function readPack(
  image: File | string,
  onProgress?: (pct: number, label: string) => void,
): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng", 1, {
    logger: (m: { status: string; progress: number }) => {
      if (!onProgress) return;
      if (m.status === "recognizing text") {
        onProgress(Math.round((m.progress || 0) * 100), "Reading text");
      } else if (m.status === "loading tesseract core" || m.status === "initializing tesseract") {
        onProgress(0, "Preparing reader");
      } else if (m.status === "loading language traineddata") {
        onProgress(0, "Loading language");
      }
    },
  });

  try {
    const { data } = await worker.recognize(image);
    return data.text ?? "";
  } finally {
    await worker.terminate();
  }
}
