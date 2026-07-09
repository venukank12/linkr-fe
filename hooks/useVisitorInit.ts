"use client";

import { useEffect } from "react";

import { getVisitorId } from "@/lib/visitor";

export function useVisitorInit() {
  useEffect(() => {
    void getVisitorId();
  }, []);
}
