import { z } from "zod";

export const leadFormSchema = z.object({
  full_name: z
    .string()
    .min(2, { message: "Nama lengkap minimal 2 karakter." })
    .max(80, { message: "Nama tidak boleh melebihi 80 karakter." }),
  email: z
    .string()
    .min(1, { message: "Email wajib diisi." })
    .email({ message: "Format email tidak valid (contoh: nama@email.com)." }),
  focus_track: z.enum(
    [
      "Internship Preparation",
      "First Job Preparation",
      "CV & Resume Improvement",
      "Career Development",
    ],
    {
      errorMap: () => ({ message: "Pilih salah satu fokus track kariermu." }),
    }
  ),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;
