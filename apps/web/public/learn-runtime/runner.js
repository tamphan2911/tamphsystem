const pythonBase = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
const rBase = "https://webr.r-wasm.org/v0.4.2/";
const outputLimit = 24_000;
let runtime;

self.onmessage = async ({
  data: { language, code, input, showPlots, pythonPackages },
}) => {
  let text = "";
  let hasError = false;
  const images = [];
  const write = (line) => {
    if (text.length < outputLimit)
      text += String(line).slice(0, outputLimit - text.length) + "\n";
  };
  try {
    if (language === "python") {
      if (!runtime) {
        const { loadPyodide } = await import(pythonBase + "pyodide.mjs");
        runtime = await loadPyodide({ indexURL: pythonBase });
      }
      const lines = input ? input.split(/\r?\n/) : [];
      runtime.setStdout({ batched: write });
      runtime.setStderr({ batched: write });
      runtime.setStdin({ stdin: () => lines.shift() });
      if (pythonPackages?.length) await runtime.loadPackage(pythonPackages);
      const globals = runtime.toPy({});
      try {
        const result = await runtime.runPythonAsync(code, { globals });
        if (result !== undefined && result !== null) {
          write(result);
          result.destroy?.();
        }
      } finally {
        globals.destroy();
      }
    } else {
      if (!runtime) {
        const { WebR, ChannelType } = await import(rBase + "webr.mjs");
        runtime = new WebR({
          baseUrl: rBase,
          channelType: ChannelType.PostMessage,
        });
        await runtime.init();
      }
      const shelter = await new runtime.Shelter();
      try {
        const env = await shelter.evalR("new.env(parent = globalenv())");
        if (input) await env.bind("test_data", input);
        const result = await shelter.captureR(code, {
          env,
          withAutoprint: true,
          captureGraphics: showPlots === true,
          ...(showPlots && {
            captureGraphicsOptions: { width: 720, height: 440 },
          }),
        });
        for (const bitmap of (result.images ?? []).slice(0, 3)) {
          const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
          canvas.getContext("bitmaprenderer").transferFromImageBitmap(bitmap);
          images.push(await canvas.convertToBlob({ type: "image/png" }));
        }
        for (const bitmap of (result.images ?? []).slice(3)) bitmap.close();
        for (const event of result.output) {
          if (event.type === "error") hasError = true;
          if (
            ["stdout", "stderr", "error", "warning", "message"].includes(
              event.type,
            )
          ) {
            write(
              typeof event.data === "string"
                ? event.data
                : (event.data?.message ?? String(event.data)),
            );
          }
        }
      } finally {
        await shelter.purge();
      }
    }
  } catch (error) {
    hasError = true;
    write(error instanceof Error ? error.message : error);
  }
  self.postMessage({
    text: text.slice(0, outputLimit).trimEnd(),
    hasError,
    images,
  });
};
