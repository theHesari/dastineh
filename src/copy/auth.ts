import { toPersianDigits } from "@/lib/digits";

export const auth = {
  title: "ورود",
  phone: "شماره‌ی موبایل",
  phonePlaceholder: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
  sendCode: "دریافت کد",
  code: "کد تأیید",
  codeSent: "کد تأیید فرستاده شد به",
  devCode: (code: string) => `حالت آزمایشی: کد شما ${toPersianDigits(code)} است.`,
  name: "نام شما",
  confirm: "ورود",
  changePhone: "تغییر شماره",
  resend: "کد تازه",
  signOut: "خروج",
  errors: {
    phone: "شماره‌ی موبایل درست نیست. مثلاً ۰۹۱۲۳۴۵۶۷۸۹",
    rate: "چند بار پشت سر هم کد خواستید. چند دقیقه دیگر دوباره امتحان کنید.",
    wrong: "کد درست نیست. دوباره وارد کنید.",
    expired: "کد منقضی شده است. کد تازه بگیرید.",
    tries: "چند بار کد اشتباه وارد شد. کد تازه بگیرید.",
    name: "نامتان را بنویسید.",
  },
} as const;
