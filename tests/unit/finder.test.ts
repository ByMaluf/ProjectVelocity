import { describe, expect, it } from "vitest";
import { prioritiesFor, recommend, type Energy, type Terrain } from "@/features/finder/recommend";

const terrains: Terrain[] = ["road", "trail", "city"];
const energies: Energy[] = ["human", "assist"];
const combinations = energies.flatMap((energy) => terrains.flatMap((terrain) => prioritiesFor(energy).map((priority) => ({ terrain, energy, priority }))));

describe("bike finder", () => {
  it("follows terrain when the rider wants no motor", () => {
    expect(recommend({ terrain: "road", energy: "human", priority: "speed" }).slug).toBe("aero-vector");
    expect(recommend({ terrain: "trail", energy: "human", priority: "control" }).slug).toBe("trail-rift");
    expect(recommend({ terrain: "city", energy: "human", priority: "daily" }).slug).toBe("urban-flow");
  });

  it("recommends the only electric bike when assistance is wanted", () => {
    for (const terrain of terrains) expect(recommend({ terrain, energy: "assist", priority: "assist" }).slug).toBe("e-line-pulse");
  });

  it("says plainly that the Pulse is not a technical trail bike", () => {
    expect(recommend({ terrain: "trail", energy: "assist", priority: "control" }).reasons.join(" ")).toContain("technical trails");
  });

  it("offers assistance as a priority only with a motor", () => {
    expect(prioritiesFor("human")).not.toContain("assist");
    expect(prioritiesFor("assist")).toContain("assist");
  });

  it.each(combinations)("explains $energy / $terrain / $priority with distinct reasons", (answers) => {
    const { reasons } = recommend(answers);
    expect(reasons.length).toBeGreaterThanOrEqual(2);
    expect(new Set(reasons).size).toBe(reasons.length);
    expect(reasons.every(Boolean)).toBe(true);
    expect(recommend(answers)).toEqual(recommend(answers));
  });
});
