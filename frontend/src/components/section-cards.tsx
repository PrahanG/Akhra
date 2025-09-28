import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SectionCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 lg:px-6">
      
      {/* Total Tourists in Jharkhand */}
      <Card>
        <CardHeader className="relative">
          <CardDescription>Total Tourists (Jharkhand)</CardDescription>
          <CardTitle className="text-2xl md:text-3xl font-semibold tabular-nums">
            1,25,000
          </CardTitle>
          <div className="absolute right-4 top-4">
            <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
              <TrendingUpIcon className="size-3" />
              +8%
            </Badge>
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <div className="flex gap-2 font-medium">
            Increase from last month <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Includes domestic and international tourists visiting Jharkhand
          </div>
        </CardFooter>
      </Card>

      {/* New Tourist Arrivals in Jharkhand */}
      <Card>
        <CardHeader className="relative">
          <CardDescription>New Arrivals</CardDescription>
          <CardTitle className="text-2xl md:text-3xl font-semibold tabular-nums">
            45,000
          </CardTitle>
          <div className="absolute right-4 top-4">
            <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
              <TrendingUpIcon className="size-3" />
              +5%
            </Badge>
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <div className="flex gap-2 font-medium">
            More tourists than last month <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Popular destinations: Ranchi, Netarhat, Deoghar, Betla National Park
          </div>
        </CardFooter>
      </Card>

      {/* Most Visited Attraction in Jharkhand */}
      <Card>
        <CardHeader className="relative">
          <CardDescription>Top Attraction</CardDescription>
          <CardTitle className="text-2xl md:text-3xl font-semibold tabular-nums">
            Baidyanath Dham
          </CardTitle>
          <div className="absolute right-4 top-4">
            <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
              <TrendingUpIcon className="size-3" />
              +12%
            </Badge>
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <div className="flex gap-2 font-medium">
            Highest monthly visitors <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Pilgrimage & cultural tourism in Jharkhand
          </div>
        </CardFooter>
      </Card>

      {/* Tourism Growth Rate in Jharkhand */}
      <Card>
        <CardHeader className="relative">
          <CardDescription>Tourism Growth Rate</CardDescription>
          <CardTitle className="text-2xl md:text-3xl font-semibold tabular-nums">
            6.5%
          </CardTitle>
          <div className="absolute right-4 top-4">
            <Badge variant="outline" className="flex gap-1 rounded-lg text-xs">
              <TrendingUpIcon className="size-3" />
              +6.5%
            </Badge>
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <div className="flex gap-2 font-medium">
            Steady increase in tourism <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Based on visitor data from the last 12 months in Jharkhand
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
