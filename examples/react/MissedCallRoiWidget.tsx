import { useEffect, useRef } from "react";

export type VerticalPreset =
  | "hvac"
  | "dental"
  | "law-firms"
  | "medspa"
  | "plumbing"
  | "roofing"
  | "auto-repair"
  | "veterinary"
  | "real-estate"
  | "chiro-pt"
  | "accounting"
  | "insurance"
  | "salons";

export interface MissedCallRoiWidgetProps {
  vertical?: VerticalPreset;
  missed?: number;
  ticket?: number;
  close?: number;
  calls?: number;
  rows?: 1 | 2 | 3 | 4 | 5;
  theme?: "light" | "dark" | "auto";
  lock?: boolean;
  source?: string;
}

const SCRIPT_SRC = "https://aireceptionists.cc/widget/missed-call-roi.js";

export function MissedCallRoiWidget({
  vertical = "hvac",
  missed,
  ticket,
  close,
  calls,
  rows = 3,
  theme = "light",
  lock = false,
  source = "react-app",
}: MissedCallRoiWidgetProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const s = document.createElement("script");
      s.src = SCRIPT_SRC;
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  return (
    <div
      ref={ref}
      data-aireceptionists-roi=""
      data-vertical={vertical}
      data-missed={missed !== undefined ? String(missed) : undefined}
      data-ticket={ticket !== undefined ? String(ticket) : undefined}
      data-close={close !== undefined ? String(close) : undefined}
      data-calls={calls !== undefined ? String(calls) : undefined}
      data-rows={String(rows)}
      data-theme={theme}
      data-lock={lock ? "1" : undefined}
      data-source={source}
    />
  );
}
