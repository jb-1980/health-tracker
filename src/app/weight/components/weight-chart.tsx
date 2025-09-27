"use client"
import { AspectRatioBox } from "@/components/AspectRatioBox"
import { MetricDTO, MetricName } from "@/definitions/metrics"
import { dateValueFormatter } from "@/lib/dates"
import { LineChart } from "@mui/x-charts/LineChart"

export const WeightChart = (props: {
  data: MetricDTO<MetricName.WEIGHT>[]
}) => {
  const data = props.data.map((d) => ({
    date: new Date(d.date),
    weight: d.value,
  }))
  return (
    <AspectRatioBox ratio={16 / 9}>
      <LineChart
        dataset={data.sort((a, b) => a.date.getTime() - b.date.getTime())}
        series={[{ dataKey: "weight", label: "Weight (lbs)" }]}
        xAxis={[
          {
            dataKey: "date",
            scaleType: "time",
            valueFormatter: dateValueFormatter,
          },
        ]}
      />
    </AspectRatioBox>
  )
}
