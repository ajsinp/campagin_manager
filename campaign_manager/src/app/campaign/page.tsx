"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { API_URL } from "../config";
import { Campaign } from "@/types/campaign";
import CampaignTable from "@/components/CampaignTable";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const navEntry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const navigationType = navEntry?.type || "navigate";

    axios
      .get(`${API_URL}/campaign`)
      .then((res) => setCampaigns(res.data))
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));

    if (navigationType === "reload") {
      setTimeout(() => {
        axios
          .get(`${API_URL}/clear`)
          .then(() => console.log("✅ Campaigns cleared on reload"))
          .catch((err) => console.error("❌ Failed to clear:", err));
      }, 5000);
    }
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Campaigns</h1>
        <Link
          href="/campaign/new"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Create Campaign
        </Link>
      </div>

      {loading ? <p>Loading...</p> : <CampaignTable campaigns={campaigns} />}
    </div>
  );
}
