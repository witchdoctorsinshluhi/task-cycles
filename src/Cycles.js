export function rangeSum(start, end) {
  let total = 0;
  const lower = Math.min(start, end);
  const upper = Math.max(start, end);
  for (let i = lower + (lower % 2); i <= upper; i += 2) {
    total += i;
  }
  return total;
}

export function iterationCount(a) {
  let count = 0;
  while (a > 0.1) {
    a /= 2;
    count++;
  }
  return count;
}

export function symbolsReplace(message) {
  const chars = Array.from(message);
  if (chars.length < 3) return message;
  let index = 2;
  do {
    chars[index] = '_';
    index += 3;
  } while (index < chars.length);
  return chars.join('');
}
