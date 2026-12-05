export async function register() {
  // Next sets this value separately for its Node and Edge builds.
  // eslint-disable-next-line turbo/no-undeclared-env-vars
  if (process.env.NEXT_RUNTIME === "nodejs") {
    if (!process.env.DATABASE_URL) return;
    const { finishExpiredExercises } =
      await import("./sites/learn/lib/attemptStore");
    let running = false;
    const timer = setInterval(async () => {
      if (running) return;
      running = true;
      try {
        await finishExpiredExercises();
      } catch (error) {
        console.error(
          "Could not finalize expired Learning Hub exercises",
          error,
        );
      } finally {
        running = false;
      }
    }, 15_000);
    timer.unref();
  }
}
