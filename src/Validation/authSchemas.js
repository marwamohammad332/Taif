
import * as yup from "yup";

export const registerSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .required("validation.fullName.required")
    .min(3, "validation.fullName.min"),

  userName: yup
    .string()
    .trim()
    .required("validation.userName.required")
    .min(6, "validation.userName.min")
    .matches(/^[A-Za-z0-9._]+$/, "validation.userName.pattern"),

  email: yup
    .string()
    .trim()
    .required("validation.email.required")
    .email("validation.email.invalid")
    .matches(/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, "validation.email.invalid"),

  phoneNumber: yup
    .string()
    .required("validation.phoneNumber.required")
    .test(
      "ps-mobile",
      "validation.phoneNumber.invalidPs",
      (v) => /^5[69]\d{7}$/.test((v || "").replace(/\D/g, "").replace(/^0+/, ""))
    ),

  password: yup
    .string()
    .required("validation.password.required")
    .min(8, "validation.password.min8")
    .matches(/[A-Z]/, "validation.password.uppercase")
    .matches(/[a-z]/, "validation.password.lowercase")
    .matches(/\d/, "validation.password.number")
    .matches(/[^A-Za-z0-9\s]/, "validation.password.symbol"),

  terms: yup
    .boolean()
    .oneOf([true], "validation.terms.required"),
});
export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required("validation.email.required")
    .email("validation.email.invalid"),

  password: yup
    .string()
    .required("validation.password.required"),
});

export const sendCodeSchema = yup.object({
  email: yup.string().email("validation.email.invalid").required("validation.email.required"),
});
export const resetPasswordSchema = yup.object({
  password: yup
    .string()
    .required("validation.password.required")
    .min(8, "validation.password.atLeast8")
    .matches(/[A-Z]/, "validation.password.addUppercase")
    .matches(/\d/, "validation.password.addNumber")
    .matches(/[^A-Za-z0-9]/, "validation.password.addSymbol"),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "validation.password.mismatch")
    .required("validation.password.confirmRequired"),
});

export const checkoutSchema = yup.object({
  email: yup
    .string()
    .email("validation.email.enterValid")
    .required("validation.email.required"),

  countryCode: yup
    .string()
    .required("validation.countryCode.required"),

  phone: yup
    .string()
    .required("validation.phone.required")
    .matches(/^[0-9\s]{8,12}$/, "validation.phone.invalid"),

  fullName: yup
    .string()
    .required("validation.recipientName.required"),

  city: yup
    .string()
    .required("validation.city.required"),

  neighborhood: yup
    .string()
    .required("validation.neighborhood.required"),

  street: yup
    .string()
    .required("validation.street.required"),

});
export const changePasswordSchema = yup.object({
  currentPassword: yup
    .string()
    .required("validation.currentPassword.required"),

  newPassword: yup
    .string()
    .required("validation.password.required")
    .min(8, "validation.password.atLeast8")
    .matches(/[A-Z]/, "validation.password.addUppercase")
    .matches(/\d/, "validation.password.addNumber")
    .matches(/[^A-Za-z0-9]/, "validation.password.addSymbol")
    .notOneOf(
      [yup.ref("currentPassword")],
      "validation.password.differentFromCurrent"
    ),

  confirmNewPassword: yup
    .string()
    .oneOf([yup.ref("newPassword")], "validation.password.mismatch")
    .required("validation.password.confirmNewRequired"),
});