"use server"
import { Button, ButtonGroup, Stack } from "@mui/material"
import { CholesterolDataDisplay } from "./components/cholesterol-entry"
import { CholesterolChart } from "./components/cholesterol-chart"
import { CholesterolAddButton } from "./components/cholesterol-add-button"
import { getMetricsByName } from "@/db/metrics.server"
import { verifySession } from "@/auth/verify-session"
import { Navigate } from "@/components/navigate"
import { isFailure } from "@/lib/result"
import { MetricName } from "@/definitions/metrics"
import { useState } from "react"

export default async function Cholesterol({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await verifySession()
  if (!session.isAuth) {
    return <Navigate to="/login" />
  }

  const cholesterolMetricsResult = await getMetricsByName(
    MetricName.CHOLESTEROL,
    session.user.id
  )

  if (isFailure(cholesterolMetricsResult)) {
    return (
      <div>
        Error fetching cholesterol data: {cholesterolMetricsResult.message}
      </div>
    )
  }

  const [timeRange, setTimeRange] = useState<"year" | "month" | "week">("year")

  const cholesterolMetrics = cholesterolMetricsResult.data

  return (
    <div>
      <Stack direction="column" justifyContent="center" style={{ gap: "2px" }}>
        <Stack direction="row" spacing={1} padding={1}>
          <ButtonGroup variant="contained" color="primary">
            <Button onClick={() => setTimeRange("year")}>Year</Button>
            <Button onClick={() => setTimeRange("month")}>Month</Button>
            <Button onClick={() => setTimeRange("week")}>Week</Button>
          </ButtonGroup>
        </Stack>
        <CholesterolChart data={cholesterolMetrics} timeRange={timeRange} />
        <CholesterolAddButton />
        <CholesterolDataDisplay data={cholesterolMetrics} />
      </Stack>
      {children}
    </div>
  )
}
