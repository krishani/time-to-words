// expecting time to be a string in the format like '8:15' or '12:30'

const hrMap = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
  10: "ten",
  11: "eleven",
  12: "twelve",
};

const minuteMap = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
  10: "ten",
  11: "eleven",
  12: "twelve",
  13: "thirteen",
  14: "fourteen",
  15: "fifteen",
  16: "sixteen",
  17: "seventeen",
  18: "eighteen",
  19: "nineteen",
  20: "twenty",
  21: "twenty one",
  22: "twenty two",
  23: "twenty three",
  24: "twenty four",
  25: "twenty five",
  26: "twenty six",
  27: "twenty seven",
  28: "twenty eight",
  29: "twenty nine",
  30: "thirty",
};

function convertTimeToWords(time) {
  // TODO: real code goes here!
  // validations
  if (time === "0:00") return "midnight";

  if (time === "12:00") {
    return "midday";
  }
  const splitted = time.split(":");
  const hour = splitted[0];
  const minute = splitted[1];

  if (minute === "00") {
    // two o'clock
    return `${hrMap[hour]} o'clock`;
  }
  if (Number(minute) < 30) {
    if (minute === "15") {
      return `quarter past ${hrMap[hour]}`;
    }
    return `${minuteMap[Number(minute)]} past ${hrMap[hour]}`;
  }
  if (Number(minute) >= 30) {
    if (minute === "30") {
      return `half past ${hrMap[hour]}`;
    }
    // quarter to three
    if (minute === "45") {
      return `quarter to ${hrMap[Number(hour) + 1]}`;
    }

    const remaining = 60 - Number(minute);
    const nextHour = Number(hour) + 1;

    return `${minuteMap[remaining]} to ${hrMap[nextHour]}`;
  }

  return "half past eight";
}

module.exports = { convertTimeToWords };
