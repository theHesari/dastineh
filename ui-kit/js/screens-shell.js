/* Shared pieces for the sample screens: the header, a device frame, small parts used on several pages.
   The header, footer and frame are the v2 parts, so every kit screen follows spec/DESIGN-SYSTEM.md. */
(function () {
  const { copy: C, v2: P } = window.DS;

  // As src/components/SiteHeader (§6): side "buyer" | "artist" | "none" (chooser, sign-in, system pages: no section
  // links). current = the section link underlined in the side's accent; signedIn shows «حساب من».
  const header = (side = "buyer", { cartCount = 0, signedIn = true, current = -1 } = {}) =>
    P.header(side === "artist" ? "sell" : "buy", { cart: cartCount, account: signedIn, current, links: side !== "none" });

  // A device frame: the label, then the screen as a container (its own phone rules at < 600px).
  // kind "phone" pins it to 390px; side "artist" swaps the accent to indigo; foot: false drops the footer.
  const frame = (label, body, kind = "desktop", { side = "buyer", foot = true } = {}) =>
    P.screen(label, side === "artist" ? "sell" : "buy", `${body}${foot ? P.footer() : ""}`, kind);

  const stepper = (n = 1) => `
    <span class="stepper" role="group" aria-label="${C.cartQty ?? "تعداد"}">
      <button type="button" aria-label="یکی کمتر">−</button><output>${new Intl.NumberFormat("fa-IR").format(n)}</output><button type="button" aria-label="یکی بیشتر">+</button>
    </span>`;

  window.DS.shell = { header, frame, stepper };
})();
