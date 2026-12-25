import { toPersianDigits } from "@/lib/digits";

export const auth = {
  title: "ورود",
  phone: "شماره‌ی موبایل",
  phonePlaceholder: "۰۹۱۲۳۴۵۶۷۸۹",
  sendCode: "دریافت کد",
  code: "کد تأیید",
  // No SMS provider yet: never claim the code was sent (add a "sent to …" line with the provider).
  codePrompt: "کد تأیید را وارد کنید.",
  devCode: (code: string) => `حالت آزمایشی: کد شما ${toPersianDigits(code)} است.`,
  name: "نام شما",
  welcome: "کدتان درست بود. اولین بار است که وارد می‌شوید؛ نامتان را بنویسید تا حسابتان ساخته شود.",
  createAccount: "ساختن حساب",
  confirm: "ورود",
  changePhone: "تغییر شماره",
  resend: "دریافت کد تازه",
  signOut: "خروج",
  errors: {
    phone: "شماره‌ی موبایل درست نیست. مثلاً ۰۹۱۲۳۴۵۶۷۸۹",
    rate: "چند بار پشت سر هم کد خواستید. چند دقیقه‌ی دیگر دوباره امتحان کنید.",
    wrong: "کد درست نیست. دوباره وارد کنید.",
    expired: "زمان این کد تمام شده است. کد تازه بگیرید.",
    tries: "چند بار کد اشتباه وارد شد. کد تازه بگیرید.",
    name: "نامتان را بنویسید.",
  },
} as const;
