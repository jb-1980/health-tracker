"use client"
import { AspectRatioBox } from "@/components/AspectRatioBox"
import { MetricDTO, MetricName } from "@/definitions/metrics"
import { dateValueFormatter } from "@/lib/dates"
import { LineChart } from "@mui/x-charts/LineChart"

export const BSChart = (props: {
  data: MetricDTO<MetricName.BLOOD_SUGAR>[]
}) => {
  const data = props.data.map((d) => ({
    date: new Date(d.date),
    glucose: d.value.glucose,
  }))
  return (
    <AspectRatioBox ratio={16 / 9}>
      <LineChart
        dataset={data.sort((a, b) => a.date.getTime() - b.date.getTime())}
        series={[{ dataKey: "glucose", label: "Glucose" }]}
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
