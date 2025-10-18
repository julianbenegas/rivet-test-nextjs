"use client";

import { createRivetKit } from "@rivetkit/next-js/client";
import type { registry } from "@/rivet/registry";
import { useState } from "react";

export const { useActor } = createRivetKit<typeof registry>(
  process.env.NEXT_RIVET_ENDPOINT ?? "http://localhost:3000/api/rivet"
);

export function Counter() {
  const [count, setCount] = useState(0);

  const counter = useActor({
    name: "counter",
    key: ["test"],
  });

  counter.useEvent("newCount", (x: number) => setCount(x));

  const increment = async () => {
    await counter.connection?.increment(1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
