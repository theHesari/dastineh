const PERSIAN = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC = "٠١٢٣٤٥٦٧٨٩";

export const toPersianDigits = (input: string | number) =>
  String(input).replace(/\d/g, (d) => PERSIAN[Number(d)]);

export const toLatinDigits = (input: string) =>
  input.replace(/[۰-۹٠-٩]/g, (d) => String(Math.max(PERSIAN.indexOf(d), ARABIC.indexOf(d))));
