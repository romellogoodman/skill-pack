export type DeploymentStatus = "ready" | "building" | "error" | "canceled";

export type Deployment = {
  id: string;
  project: string;
  branch: string;
  commitMessage: string;
  status: DeploymentStatus;
  durationMs: number;
  createdAt: string; // ISO timestamp
};
