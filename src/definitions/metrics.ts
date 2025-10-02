export enum MetricName {
  BLOOD_PRESSURE = "BLOOD_PRESSURE",
  BLOOD_SUGAR = "BLOOD_SUGAR",
  CHOLESTEROL = "CHOLESTEROL",
  HEART_RATE = "HEART_RATE",
  WEIGHT = "WEIGHT",
}

export type BloodPressure = {
  name: MetricName.BLOOD_PRESSURE
  value: {
    systolic: number
    diastolic: number
  }
}

export type Weight = {
  name: MetricName.WEIGHT
  value: number
}

export type HeartRate = {
  name: MetricName.HEART_RATE
  value: number
}

export type BloodSugar = {
  name: MetricName.BLOOD_SUGAR
  value: {
    glucose: number
    lastMeal: Date
    notes: string
  }
}

export type Cholesterol = {
  name: MetricName.CHOLESTEROL
  value: {
    ldl: number
    hdl: number
    nonHdl: number
    triglycerides: number
    total: number
  }
}

export type Metric =
  | BloodPressure
  | Weight
  | HeartRate
  | Cholesterol
  | BloodSugar

export type MetricDTO<T extends MetricName> = {
  id: string
  date: string
  name: T
  value: Extract<Metric, { name: T }>["value"]
}
