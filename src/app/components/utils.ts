export const cleanCoverLetter = (text: string) => {
  return text
    .replace(/^(.*?)(Dear\s+)/is, "Dear ")
    .replace(/\n*Sincerely[,\s]*\n*\w+[\s]*$/i, "");
};