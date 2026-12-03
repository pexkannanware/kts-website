/**
 * Classroom batch scheduling — data model.
 *
 * Not yet live. When batch dates are finalised, implement a
 * `BatchSource` (a JSON file, CMS, Google Sheet, Airtable, database…) and
 * register it in ./index.ts. Programme pages already render upcoming
 * batches when the `batchScheduling` feature flag is on and the source
 * returns data.
 */

export type DeliveryMode = "classroom" | "online" | "hybrid";

export type BatchStatus = "open" | "filling-fast" | "waitlist" | "closed";

export interface ClassroomBatch {
  id: string;
  /** Programme slug from src/data/programmes.ts */
  programmeSlug: string;
  /** ISO date, e.g. 2027-01-12 */
  startDate: string;
  endDate?: string;
  /** Human-readable timing, e.g. "Weekdays, 10:00–13:00" */
  timing?: string;
  mode: DeliveryMode;
  venue?: string;
  seatsTotal?: number;
  seatsRemaining?: number;
  status: BatchStatus;
  /** Optional deep link to a calendar booking for counselling or seat holds. */
  bookingUrl?: string;
}

export interface BatchSource {
  listUpcoming(programmeSlug?: string): Promise<ClassroomBatch[]>;
}

/**
 * Calendar booking (counselling calls, campus visits). Implement with a
 * provider such as Cal.com, Calendly or Zoho Bookings.
 */
export interface BookingProvider {
  /** URL to open a booking flow, optionally pre-filled for a programme. */
  bookingUrl(options: { programmeSlug?: string; purpose: "counselling" | "campus-visit" | "seat" }): string | null;
}
