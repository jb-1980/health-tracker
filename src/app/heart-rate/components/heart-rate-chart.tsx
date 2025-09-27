"use client"
import { AspectRatioBox } from "@/components/AspectRatioBox"
import { MetricDTO, MetricName } from "@/definitions/metrics"
import { dateValueFormatter } from "@/lib/dates"
import { LineChart } from "@mui/x-charts/LineChart"

export const HeartRateChart = (props: {
  data: MetricDTO<MetricName.HEART_RATE>[]
}) => {
  const data = props.data.map((d) => ({
    date: new Date(d.date),
    heartRate: d.value,
  }))
  return (
    <AspectRatioBox ratio={16 / 9}>
      <LineChart
        dataset={data.sort((a, b) => a.date.getTime() - b.date.getTime())}
        series={[{ dataKey: "heartRate", label: "Heart Rate" }]}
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
