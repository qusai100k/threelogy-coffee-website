"use client";

import React from "react";
import { BlockId } from "./DeckContext";

interface MotionRevealProps {
  blockId: BlockId;
  children: React.ReactNode;
}

/**
 * Block-level wrapper.
 * Never traps an entire block at opacity: 0; per-section choreography
 * is handled by ScrollReveal inside each section.
 */
export function MotionReveal({ children }: MotionRevealProps) {
  return <div>{children}</div>;
}
