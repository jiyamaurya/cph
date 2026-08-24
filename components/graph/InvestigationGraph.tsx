"use client";

import { useEffect, useRef, useState } from "react";
import cytoscape, { Core, NodeSingular, EdgeSingular } from "cytoscape";
// @ts-expect-error - no types shipped
import cola from "cytoscape-cola";
import { entities, edges } from "@/lib/data";
import { entityColorMap } from "@/components/case/EntityIcon";
import { riskColor } from "@/lib/utils";
import { Entity } from "@/lib/types";

if (typeof cytoscape !== "undefined") {
  try {
    cytoscape.use(cola);
  } catch {
    // already registered
  }
}

export function InvestigationGraph({
  onSelect,
  filterTypes,
}: {
  onSelect: (e: Entity | null) => void;
  filterTypes: Set<string>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const visibleEntities = entities.filter((e) => filterTypes.has(e.type));
    const visibleIds = new Set(visibleEntities.map((e) => e.id));
    const visibleEdges = edges.filter((ed) => visibleIds.has(ed.source) && visibleIds.has(ed.target));

    const cy = cytoscape({
      container: ref.current,
      elements: [
        ...visibleEntities.map((e) => ({
          data: { id: e.id, label: e.label, risk: e.risk, type: e.type, confidence: e.confidence },
        })),
        ...visibleEdges.map((ed) => ({
          data: {
            id: ed.id,
            source: ed.source,
            target: ed.target,
            kind: ed.kind,
            confidence: ed.confidence,
            weight: ed.weight,
          },
        })),
      ],
      style: [
        {
          selector: "node",
          style: {
            "background-color": (n: NodeSingular) => entityColorMap[n.data("type") as keyof typeof entityColorMap],
            "border-width": 2,
            "border-color": (n: NodeSingular) => riskColor(n.data("risk")),
            width: (n: NodeSingular) => 26 + n.data("risk") / 4,
            height: (n: NodeSingular) => 26 + n.data("risk") / 4,
            label: "data(label)",
            color: "#93A0BD",
            "font-size": 9,
            "font-family": "JetBrains Mono, monospace",
            "text-valign": "bottom",
            "text-margin-y": 6,
            "text-wrap": "ellipsis",
            "text-max-width": "90px",
            "overlay-opacity": 0,
          },
        },
        {
          selector: "node:selected",
          style: {
            "border-width": 3.5,
            "border-color": "#3DD6D0",
            color: "#E8EEF8",
          },
        },
        {
          selector: "edge",
          style: {
            width: (e: EdgeSingular) => 1 + (e.data("weight") as number) * 0.5,
            "line-color": "#2A3A5A",
            "line-style": (e: EdgeSingular) => (e.data("confidence") === "ambiguous" ? "dashed" : "solid"),
            "curve-style": "bezier",
            "target-arrow-shape": "triangle",
            "target-arrow-color": "#2A3A5A",
            "arrow-scale": 0.7,
            opacity: 0.85,
          },
        },
        {
          selector: "edge:selected",
          style: { "line-color": "#3DD6D0", "target-arrow-color": "#3DD6D0", opacity: 1, width: 3 },
        },
      ],
      layout: { name: "cola", animate: true, randomize: false, maxSimulationTime: 1500, nodeSpacing: () => 18 } as never,
      minZoom: 0.3,
      maxZoom: 2.5,
      wheelSensitivity: 0.25,
    });

    cy.on("tap", "node", (evt) => {
      const id = evt.target.id();
      const entity = entities.find((e) => e.id === id) ?? null;
      onSelect(entity);
    });
    cy.on("tap", (evt) => {
      if (evt.target === cy) onSelect(null);
    });

    cyRef.current = cy;
    setReady(true);

    return () => {
      cy.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterTypes.size]);

  return (
    <div className="relative h-full w-full">
      <div ref={ref} className="h-full w-full" />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-text-faint">
          Building relationship graph…
        </div>
      )}
    </div>
  );
}
