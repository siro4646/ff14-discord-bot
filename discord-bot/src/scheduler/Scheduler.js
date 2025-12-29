/**
 * シンプルな tick ベース Scheduler
 */
export class Scheduler {
  /**
   * @param {Object} params
   * @param {(now: Date) => void} params.onTick
   * @param {number} [params.intervalMs=30000]
   */
  constructor({ onTick, intervalMs = 30_000 }) {
    if (typeof onTick !== "function") {
      throw new Error("Scheduler: onTick must be function");
    }

    this.onTick = onTick;
    this.intervalMs = intervalMs;
    this.timerId = null;
  }

  start() {
    if (this.timerId) return;

    this.timerId = setInterval(() => {
      try {
        this.onTick(new Date());
      } catch (err) {
        console.error("[Scheduler] tick error", err);
      }
    }, this.intervalMs);

    console.log(
      `[Scheduler] started (interval=${this.intervalMs}ms)`
    );
  }

  stop() {
    if (!this.timerId) return;

    clearInterval(this.timerId);
    this.timerId = null;
    console.log("[Scheduler] stopped");
  }
}
