// expecting time to be a string in the format like '8:15' or '12:30'
// Assumption - This is 12 hour clock (not 24 hour)

const { hrMap, minuteMap } = require("./contsnats.js");

function validateTime(hour, minute) {
  if (
    Number.isNaN(hour) ||
    Number.isNaN(minute) ||
    hour < 0 ||
    hour > 12 ||
    minute < 0 ||
    minute > 59
  ) {
    throw new Error(
      "Invalid time: Time format should be HH:MM and values should be within range."
    );
  }
}

function convertTimeToWords(time) {
  if (!time || time.length === 0) {
    throw new Error("Invalid time: Time string cannot be empty.");
  }
  const [hourStr, minuteStr] = time.split(":");
  const hour = Number(hourStr);
  const minute = Number(minuteStr);

  validateTime(hour, minute);
  if (hour === 0 && minute === 0) return "midnight";
  if (hour === 12 && minute === 0) return "midday";
  if (minute === 15) return `quarter past ${hrMap[hour]}`;
  if (minute === 30) return `half past ${hrMap[hour]}`;
  if (minute === 0) return `${hrMap[hour]} o'clock`;
  if (minute === 45) {
    const nextHour = hour === 12 ? 1 : hour + 1;
    return `quarter to ${hrMap[nextHour]}`;
  }

  if (minute < 30) return `${minuteMap[Number(minute)]} past ${hrMap[hour]}`;
  if (minute > 30) {
    const remaining = 60 - minute;
    let nextHour = hour + 1;
    if (nextHour > 12) {
      nextHour = 1;
    }
    return `${minuteMap[remaining]} to ${hrMap[nextHour]}`;
  }
  throw new Error("Invalid time provided");
}

module.exports = { convertTimeToWords };
