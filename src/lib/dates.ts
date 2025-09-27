export const formattedDate = (date: string | Date) => {
  return new Date(date).toDateString()
}

/** Formats a date to a MM/DD string
 * @param date - The date to format
 * @returns The formatted date string in MM/DD format
 */
export const dateValueFormatter = (date: string | Date) => {
  const d = new Date(date)
  const MM = (d.getMonth() + 1).toString().padStart(2, "0")
  const DD = d.getDate().toString().padStart(2, "0")
  return `${MM}/${DD}`
}
