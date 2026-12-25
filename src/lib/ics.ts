export interface IcsEventInput {
  uid: string;
  title: string;
  description: string;
  location: string;
  startDate: string; // YYYYMMDD or YYYYMMDDTHHMMSS
  endDate: string; // YYYYMMDD or YYYYMMDDTHHMMSS
  allDay?: boolean;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

export function buildIcsContent(event: IcsEventInput): string {
  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");

  const dtStartLine = event.allDay
    ? `DTSTART;VALUE=DATE:${event.startDate}`
    : `DTSTART;TZID=Europe/London:${event.startDate}`;

  const dtEndLine = event.allDay
    ? `DTEND;VALUE=DATE:${event.endDate}`
    : `DTEND;TZID=Europe/London:${event.endDate}`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Churchmead Church of England School//Datchet//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${escapeIcsText(event.uid)}@churchmead.org`,
    `DTSTAMP:${nowStamp}`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcsFile(filename: string, event: IcsEventInput): void {
  const content = buildIcsContent(event);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".ics") ? filename : `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
