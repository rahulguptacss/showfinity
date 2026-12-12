"use client";

import Mission from "../Mission";
import type { MissionData } from "../../types";

export default function Vision({ data }: { data: MissionData }) {
  return <Mission data={data} />;
}
