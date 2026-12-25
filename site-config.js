/**
 * I-240 Coin-Op Laundry — customer-facing, PUBLIC business configuration.
 * Hours, last-load rules and manager phone: confirmed by store sign supplied
 * October 26, 2026. Prices and free-drying offer: confirmed by store manager.
 *
 * Never put employee passwords, payroll, source CSV files, or private portal
 * tokens here. This entire file is publicly readable on the website.
 * Store address, directions link and main phone confirmed by owner October 26, 2026.
 */
window.COINOP_SITE = {
  name: "I-240 Coin-Op Laundry",
  timeZone: "America/Chicago",
  // Owner-confirmed annual all-day closures: Christmas Day, Western Easter
  // Sunday and U.S. Thanksgiving (fourth Thursday of November).
  holidayClosureNote: "Closed all day on Christmas Day, Easter Sunday, and U.S. Thanksgiving (fourth Thursday in November).",
  localDateKey(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: this.timeZone, year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(date);
    const part = type => parts.find(p => p.type === type).value;
    return `${part("year")}-${part("month")}-${part("day")}`;
  },
  // Calendar-day arithmetic in UTC avoids Central DST offset changes.
  // Date keys are Oklahoma City civil dates, not UTC event timestamps.
  addCalendarDays(dateKey, days) {
    const date = new Date(dateKey + "T12:00:00Z");
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  },
  dateLabel(dateKey) {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "UTC", weekday: "long", month: "long", day: "numeric"
    }).format(new Date(dateKey + "T12:00:00Z"));
  },
  holidayName(dateKey) {
    const [year, month, day] = dateKey.split("-").map(Number);
    if (month === 12 && day === 25) return "Christmas Day";
    if (month === 11 && day >= 22 && day <= 28 &&
        new Date(dateKey + "T12:00:00Z").getUTCDay() === 4) return "Thanksgiving Day";
    if (month !== 3 && month !== 4) return null;
    // Meeus/Jones/Butcher Gregorian computus for Western Easter Sunday.
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const n = h + l - 7 * m + 114;
    const easterMonth = Math.floor(n / 31);
    const easterDay = n % 31 + 1;
    return month === easterMonth && day === easterDay ? "Easter Sunday" : null;
  },
  nextOpeningMessage(dateKey) {
    for (let offset = 1; offset <= 14; offset++) {
      const candidate = this.addCalendarDays(dateKey, offset);
      const weekday = new Intl.DateTimeFormat("en-US", {
        timeZone: "UTC", weekday: "long"
      }).format(new Date(candidate + "T12:00:00Z")).toLowerCase();
      const hours = this.hours?.[weekday];
      if (this.holidayName(candidate) || !hours || hours.closed ||
          !/^([01]\d|2[0-3]):[0-5]\d$/.test(hours.open)) continue;
      const [h, m] = hours.open.split(":").map(Number);
      const time = `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
      return "Our next regular opening is " + this.dateLabel(candidate) + ", at " + time + ".";
    }
    return "Please call before your next visit.";
  },
  city: "South Oklahoma City, Oklahoma",
  address: "7700 S Douglas Ave, Oklahoma City, OK 73139",
  googleMapsUrl: "https://maps.app.goo.gl/kz5DJzgJ6n3pVNNr9",
  // Public main store line, separate from the after-hours manager number.
  storePhone: "405-631-0466",
  // Manager contact is printed on the public store-hours sign.
  managerPhone: "405-618-1416",
  // "Paid dryer" below is the precise term used on the store sign.
  // It is separate from the offer of free drying when customers wash here.
  lastWashLoad: "19:30",
  lastPaidDryerLoad: "20:00",
  allCustomersOutBy: "21:00",
  // Times use the store's local 24-hour clock, America/Chicago.
  hours: {
    monday: { open: "08:00", close: "21:00" },
    tuesday: { open: "08:00", close: "21:00" },
    wednesday: { open: "08:00", close: "21:00" },
    thursday: { open: "08:00", close: "21:00" },
    friday: { open: "08:00", close: "21:00" },
    saturday: { open: "08:00", close: "21:00" },
    sunday: { open: "08:00", close: "21:00" }
  },
  washerPrices: [
    { title: "Double loader", loadLabel: "2 LOADS", price: 5.25 },
    { title: "Triple loader", loadLabel: "3 LOADS", price: 9.00 },
    { title: "Quadruple loader", loadLabel: "4 LOADS", price: 11.25 }
  ],
  freeDryingWhenYouWashHere: true,
  // Approved changer conditions from the existing customer-only service.
  publicMachineStatusUrl: "https://i240status.mccrarytechnology.com/v1/i240/coin-changers",
  // Dedicated, sanitized attendant status URL (HTTPS only, not the employee portal).
  // Verified independent customer-only HTTPS status service.
  // This is NOT the private employee portal or the full schedule API.
  publicAttendantStatusUrl: "https://i240status.mccrarytechnology.com/v1/i240/attendant"
};