"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cart } from "./use-cart";

export function ClearCartButton() {
  const [cleared, setCleared] = useState(false);
  return (
    <div data-js-only className="flex flex-wrap items-center gap-4">
      <Button
        variant="secondary"
        onClick={() => {
          cart.clear();
          setCleared(true);
        }}
      >
        Clear stored cart
      </Button>
      <p role="status" className="text-steel">
        {cleared && "Done. Nothing is stored."}
      </p>
    </div>
  );
}
