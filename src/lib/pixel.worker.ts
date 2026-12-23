import { runPixelJob, type PixelJob } from "./pixel-jobs";

type Scope = {
  onmessage: ((e: MessageEvent<{ id: number; job: PixelJob }>) => void) | null;
  postMessage: (message: unknown) => void;
};

const scope = self as unknown as Scope;

scope.onmessage = ({ data: { id, job } }) => {
  try {
    scope.postMessage({ id, result: runPixelJob(job) });
  } catch (err) {
    scope.postMessage({ id, error: err instanceof Error ? err.message : "Image analysis failed" });
  }
};
