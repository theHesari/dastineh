// The first sentence of an artist's story (F-02.R12): up to the first Persian or Latin full stop, question or exclamation
// mark, else the first line. Used as the one line the landing gives an artist.
export const firstSentence = (text: string) => {
  const line = text.trim().split("\n")[0] ?? "";
  const m = line.match(/^.*?[.!?؟](?=\s|$)/);
  return (m ? m[0] : line).trim();
};
