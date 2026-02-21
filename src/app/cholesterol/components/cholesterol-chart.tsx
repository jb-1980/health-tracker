"use client"
import { AspectRatioBox } from "@/components/AspectRatioBox"
import { MetricDTO, MetricName } from "@/definitions/metrics"
import { dateValueFormatter } from "@/lib/dates"
import { Stack } from "@mui/material"
import { LineChart } from "@mui/x-charts/LineChart"
import { useState } from "react"

export const CholesterolChart = (props: {
  data: MetricDTO<MetricName.CHOLESTEROL>[]
  timeRange: "year" | "month" | "week"
}) => {

  const data = props.data
    .map((d) => ({
      date: new Date(d.date),
      total: d.value.total,
      hdl: d.value.hdl,
      ldl: d.value.ldl,
    }))
    .filter((d) => {
      const now = new Date()
      if (props.timeRange === "year") {
        const oneYearAgo = new Date(
          now.getFullYear() - 1,
          now.getMonth(),
          now.getDate()
        )
        return d.date >= oneYearAgo
      } else if (props.timeRange === "month") {
        const oneMonthAgo = new Date(
          now.getFullYear(),
          now.getMonth() - 1,
          now.getDate()
        )
        return d.date >= oneMonthAgo
      } else if (props.timeRange === "week") {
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
