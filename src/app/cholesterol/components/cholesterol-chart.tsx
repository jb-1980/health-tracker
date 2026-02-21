"use client"
import { AspectRatioBox } from "@/components/AspectRatioBox"
import { MetricDTO, MetricName } from "@/definitions/metrics"
import { dateValueFormatter } from "@/lib/dates"
import { Button, ButtonGroup, Stack } from "@mui/material"
import { LineChart } from "@mui/x-charts/LineChart"
import { useState } from "react"

export const CholesterolChart = (props: {
  data: MetricDTO<MetricName.CHOLESTEROL>[]
}) => {
  const [timeRange, setTimeRange] = useState<"year" | "month" | "week">("year")

  const data = props.data
    .map((d) => ({
      date: new Date(d.date),
      total: d.value.total,
      hdl: d.value.hdl,
      ldl: d.value.ldl,
    }))
    .filter((d) => {
      const now = new Date()
      if (timeRange === "year") {
        const oneYearAgo = new Date(
          now.getFullYear() - 1,
          now.getMonth(),
          now.getDate()
        )
        return d.date >= oneYearAgo
      } else if (timeRange === "month") {
        const oneMonthAgo = new Date(
          now.getFullYear(),
          now.getMonth() - 1,
          now.getDate()
        )
        return d.date >= oneMonthAgo
      } else if (timeRange === "week") {
        const oneWeekAgo = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate() - 7
        )
        return d.date >= oneWeekAgo
      }
      return true
    })
    .toSorted((a, b) => a.date.getTime() - b.date.getTime())
  return (
    <>
      <Stack direction="row" spacing={1} padding={1}>
        <ButtonGroup variant="contained" color="primary">
          <Button onClick={() => setTimeRange("year")}>Year</Button>
          <Button onClick={() => setTimeRange("month")}>Month</Button>
          <Button onClick={() => setTimeRange("week")}>Week</Button>
        </ButtonGroup>
      </Stack>
      <AspectRatioBox ratio={16 / 9}>
        <LineChart
          dataset={data}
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
    </>
  )
}
