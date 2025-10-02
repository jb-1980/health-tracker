"use server"
import { createMetric } from "@/db/metrics.server"
import { MetricName } from "@/definitions/metrics"
import { AddBSState } from "./definitions"
import { isFailure } from "@/lib/result"
import { redirect } from "next/navigation"

export const addBS = async (
  state: AddBSState,
  formData: FormData
): Promise<AddBSState> => {
  const glucose = formData.get("glucose") as string
  const timestamp = formData.get("datetime") as string
  const lastMeal = formData.get("lastMeal") as string
  const notes = formData.get("notes") as string

  const createResult = await createMetric({
    name: MetricName.BLOOD_SUGAR,
    userId: state.userId,
    timestamp: new Date(timestamp),
    value: {
      glucose: Number(glucose),
      lastMeal: new Date(lastMeal),
      notes,
    },
  })

  if (isFailure(createResult)) {
    console.error(createResult.error)
    return {
      ...state,
      error: createResult.message,
    }
  }

  redirect("/blood-sugar")
}
