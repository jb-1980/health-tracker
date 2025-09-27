"use client"
import { AspectRatioBox } from "@/components/AspectRatioBox"
import { MetricDTO, MetricName } from "@/definitions/metrics"
import { dateValueFormatter } from "@/lib/dates"
import { LineChart } from "@mui/x-charts/LineChart"

export const CholesterolChart = (props: {
  data: MetricDTO<MetricName.CHOLESTEROL>[]
}) => {
  const data = props.data.map((d) => ({
    date: new Date(d.date),
    total: d.value.total,
    hdl: d.value.hdl,
    ldl: d.value.ldl,
  }))
  return (
    <AspectRatioBox ratio={16 / 9}>
      <LineChart
        dataset={data.sort((a, b) => a.date.getTime() - b.date.getTime())}
        series={[
          { dataKey: "total", label: "Total Cholesterol" },
          { dataKey: "hdl", label: "HDL" },
          { dataKey: "ldl", label: "LDL" },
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
