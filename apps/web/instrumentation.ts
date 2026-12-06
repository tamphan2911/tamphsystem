export async function register() {
  // Next sets this value separately for its Node and Edge builds.
  // eslint-disable-next-line turbo/no-undeclared-env-vars
  if (process.env.NEXT_RUNTIME === "nodejs") {
    if (!process.env.DATABASE_URL) return;
    const { finishExpiredExercises } =
      await import("./sites/learn/lib/attemptStore");
    const { processGradingJob } =
      await import("./sites/learn/lib/gradingWorker");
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
    let graders = 0;
    const grade = async () => {
      graders++;
      try {
        await processGradingJob();
      } catch {
        console.error("Could not process the Learning Hub grading queue.");
      } finally {
        graders--;
      }
    };
    const grades = setInterval(() => {
      while (graders < 3) void grade();
    }, 15_000);
    grades.unref();
  }
}
