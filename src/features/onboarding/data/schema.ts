import { z } from "zod";

// Tenant schema
export const tenantSchema = z.object({
  id: z.string(),
  companyName: z.string(),
  companyEmail: z.string().email(),
  companyPhone: z.string(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  industry: z.string().optional(),
  size: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  taxId: z.string().optional(),
  status: z.enum(["active", "inactive", "suspended", "pending"]),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export type Tenant = z.infer<typeof tenantSchema>;

// Owner user schema for onboarding
export const ownerUserSchema = z.object({
  id: z.string(),
  tenantId: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  phoneNumber: z.string(),
  role: z.literal("owner"),
  status: z.enum(["active", "inactive", "invited", "suspended"]),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export type OwnerUser = z.infer<typeof ownerUserSchema>;

// Onboarding form schema
export const onboardingFormSchema = z
  .object({
    // Company Information
    companyName: z.string().min(1, "Company name is required."),
    companyEmail: z.email({
      error: (iss) =>
        iss.input === "" ? "Company email is required." : undefined,
    }),
    companyPhone: z.string().min(1, "Company phone is required."),
    website: z.string().url("Invalid URL format").optional().or(z.literal("")),
    industry: z.string().optional(),
    companySize: z.string().optional(),

    // Address Information
    address: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    zipCode: z.string().optional(),
    country: z.string().optional(),
    taxId: z.string().optional(),

    // Owner Information
    ownerFirstName: z.string().min(1, "Owner first name is required."),
    ownerLastName: z.string().min(1, "Owner last name is required."),
    ownerEmail: z.email({
      error: (iss) =>
        iss.input === "" ? "Owner email is required." : undefined,
    }),
    ownerPhone: z.string().min(1, "Owner phone is required."),
    ownerPassword: z
      .string()
      .min(8, "Password must be at least 8 characters long.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/\d/, "Password must contain at least one number."),
    confirmPassword: z.string().min(1, "Please confirm your password."),

    // Terms and conditions
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions.",
    }),
  })
  .refine((data) => data.ownerPassword === data.confirmPassword, {
    message: "Passwords don't match.",
    path: ["confirmPassword"],
  });

export type OnboardingForm = z.infer<typeof onboardingFormSchema>;

// Industry options
export const industries = [
  { label: "Technology", value: "technology" },
  { label: "Healthcare", value: "healthcare" },
  { label: "Finance", value: "finance" },
  { label: "Retail", value: "retail" },
  { label: "Manufacturing", value: "manufacturing" },
  { label: "Education", value: "education" },
  { label: "Real Estate", value: "real-estate" },
  { label: "Hospitality", value: "hospitality" },
  { label: "Transportation", value: "transportation" },
  { label: "Other", value: "other" },
];

// Company size options
export const companySizes = [
  { label: "1-10 employees", value: "1-10" },
  { label: "11-50 employees", value: "11-50" },
  { label: "51-200 employees", value: "51-200" },
  { label: "201-500 employees", value: "201-500" },
  { label: "501-1000 employees", value: "501-1000" },
  { label: "1000+ employees", value: "1000+" },
];
