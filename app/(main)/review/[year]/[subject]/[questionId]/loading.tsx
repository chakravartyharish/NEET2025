import { SolutionDisplaySkeleton } from "@/app/components/solutions/solution-display-skeleton"
import { PremiumBanner } from "@/app/components/solutions/premium-banner"

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <div className="-m-4 bg-muted/20 pb-32 sm:-m-6 md:-m-8">
      <PremiumBanner />
      <SolutionDisplaySkeleton />
    </div>
  )
}
