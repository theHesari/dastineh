import { beforeEach, expect, it } from "vitest";
import { rememberOpening, useOpeningWork } from "./opening";

const click = (target: Element) => rememberOpening({ target } as unknown as MouseEvent);

beforeEach(() => {
  useOpeningWork.setState({ work: null });
  document.body.innerHTML = `<a href="/works/bowl"><img alt="کاسه" src="/b.webp"></a><button>افزودن</button>`;
});

it("remembers the card photo of the work being opened (F-06.R16)", () => {
  const img = document.querySelector("img")!;
  Object.defineProperty(img, "currentSrc", { value: "/b-384.webp" });
  click(img);
  expect(useOpeningWork.getState().work).toEqual({ id: "bowl", src: "/b-384.webp", alt: "کاسه" });
});

it("other clicks leave it alone, so the product page is not rebuilt under the buyer's click", () => {
  useOpeningWork.setState({ work: { id: "bowl", src: "/b.webp", alt: "" } });
  click(document.querySelector("button")!);
  expect(useOpeningWork.getState().work?.id).toBe("bowl");
});
