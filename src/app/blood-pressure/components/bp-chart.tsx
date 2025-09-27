"use client"
import { AspectRatioBox } from "@/components/AspectRatioBox"
import { MetricDTO, MetricName } from "@/definitions/metrics"
import { dateValueFormatter } from "@/lib/dates"
import { LineChart } from "@mui/x-charts/LineChart"

export const BPChart = (props: {
  data: MetricDTO<MetricName.BLOOD_PRESSURE>[]
}) => {
  const data = props.data.map((d) => ({
    date: new Date(d.date),
    diastolic: d.value.diastolic,
    systolic: d.value.systolic,
  }))
  return (
    <AspectRatioBox ratio={16 / 9}>
      <LineChart
        dataset={data.sort((a, b) => a.date.getTime() - b.date.getTime())}
        series={[
          { dataKey: "diastolic", label: "DIA" },
          { dataKey: "systolic", label: "SYS" },
        ]}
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
