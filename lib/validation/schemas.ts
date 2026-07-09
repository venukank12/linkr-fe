import * as yup from "yup";

const aliasPattern = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,62}[a-zA-Z0-9]$/;

export const loginSchema = yup.object({
  email: yup.string().email("Enter a valid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;

export const createLinkSchema = yup.object({
  originalUrl: yup
    .string()
    .required("URL is required")
    .matches(/^https?:\/\/.+/, "URL must start with http:// or https://"),
  alias: yup
    .string()
    .default("")
    .test("alias-format", "Alias must be 3-64 alphanumeric characters with optional hyphens", (value) => {
      if (!value || value.trim() === "") return true;
      return aliasPattern.test(value.trim());
    }),
});

export type CreateLinkFormValues = yup.InferType<typeof createLinkSchema>;
