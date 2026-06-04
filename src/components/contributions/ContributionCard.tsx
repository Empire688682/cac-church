import { formatNGN } from "@/lib/utils/currency";
import type { Contribution } from "@/types";

export default function ContributionCard({ contribution }: { contribution: Contribution }) {
  return (
    <div>
      <p>{contribution.type}</p>
      <p>{formatNGN(contribution.amount)}</p>
      <span>{contribution.verified ? "Verified" : "Pending"}</span>
    </div>
  );
}
