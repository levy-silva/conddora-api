export const capitalizeWord = (value: string) =>
  value
    .toLowerCase()
    .split(/\s+/)
    .map((w) => `${w.at(0)?.toUpperCase()}${w.slice(1)}`)
    .join(' ');
