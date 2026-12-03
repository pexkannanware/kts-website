import { features } from "@/config/site";
import type { BatchSource, BookingProvider, ClassroomBatch } from "./types";

export type { ClassroomBatch, BatchSource, BookingProvider } from "./types";

/**
 * Default source: no published batches. Replace with a real implementation
 * once schedules are confirmed — nothing else in the UI needs to change.
 */
const emptySource: BatchSource = {
  async listUpcoming() {
    return [];
  },
};

const noBooking: BookingProvider = {
  bookingUrl() {
    return null;
  },
};

let batchSource: BatchSource = emptySource;
let bookingProvider: BookingProvider = noBooking;

export function registerBatchSource(source: BatchSource) {
  batchSource = source;
}

export function registerBookingProvider(provider: BookingProvider) {
  bookingProvider = provider;
}

export async function getUpcomingBatches(programmeSlug?: string): Promise<ClassroomBatch[]> {
  if (!features.batchScheduling) return [];
  const batches = await batchSource.listUpcoming(programmeSlug);
  const today = new Date().toISOString().slice(0, 10);
  return batches
    .filter((b) => b.startDate >= today && b.status !== "closed")
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function getBookingUrl(options: Parameters<BookingProvider["bookingUrl"]>[0]): string | null {
  if (!features.calendarBooking) return null;
  return bookingProvider.bookingUrl(options);
}
