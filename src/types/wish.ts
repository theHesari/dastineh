// A buyer's request for something they could not find (F-02.R13).
export type WishKind = "wish" | "question"; // a buyer's request (F-02.R13) or an artist's question (F-03.R14)

export interface Wish {
  kind: WishKind;
  body: string;
  phone: string | null;
}
