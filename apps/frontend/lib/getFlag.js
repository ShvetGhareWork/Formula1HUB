const nationalityMap = {
  British: "gb",
  Italian: "it",
  German: "de",
  Austrian: "at",
  French: "fr",
  American: "us",
  Dutch: "nl",
  Swiss: "ch",
  Spanish: "es",
  Japanese: "jp",
  Australian: "au",
  Canadian: "ca",
};

export function getFlag(nationality) {
  const code = nationalityMap[nationality];
  if (!code) return null;
  return `https://flagcdn.com/${code}.svg`;
}
