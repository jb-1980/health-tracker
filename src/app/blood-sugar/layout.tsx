"use server"
import { Stack } from "@mui/material"
import { BSDataDisplay } from "./components/bs-entry"
import { BSChart } from "./components/bs-chart"
import { AddBSButton } from "./components/bs-add-button"
import { getMetricsByName } from "@/db/metrics.server"
import { verifySession } from "@/auth/verify-session"
import { Navigate } from "@/components/navigate"
import { isFailure } from "@/lib/result"
import { MetricName } from "@/definitions/metrics"

export default async function BloodSugar({
  children,
}: {
  children?: React.ReactNode
}) {
  const session = await verifySession()
  if (!session.isAuth) {
    return <Navigate to="/login" />
  }

  const bloodSugarMetricsResult = await getMetricsByName(
    MetricName.BLOOD_SUGAR,
    session.user.id
  )

  if (isFailure(bloodSugarMetricsResult)) {
    return (
      <div>
        Error fetching blood sugar data: {bloodSugarMetricsResult.message}
      </div>
    )
  }

  const bloodSugarMetrics = bloodSugarMetricsResult.data

  return (
    <div>
      <Stack direction="column" justifyContent="center" style={{ gap: "2px" }}>
        <BSChart data={bloodSugarMetrics} />
        <AddBSButton />
        <BSDataDisplay data={bloodSugarMetrics} />
      </Stack>
      {children}
    </div>
  )
}
