export type ProjectSignal = { project: string; owner: string; profile: string; active: boolean };

export const signal: ProjectSignal = { project: "solar-forecast-g4zf", owner: "ryncamrb", profile: "0028", active: true };

export function headline(value: ProjectSignal = signal): string {
  return value.project + " / " + value.owner;
}
