"use client";

import { useEffect } from "react";

import { getVisitorId } from "@/lib/visitor";

export function VisitorInit() {
  useEffect(() => {
    void getVisitorId();
  }, []);

  return null;
}
