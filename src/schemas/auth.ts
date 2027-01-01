import { z } from 'zod';

export const AUTH_LIMITS = {
  nameMin: 3,
  nameMax: 50,
  emailMax: 50,
  passwordMin: 8,
  passwordMax: 128,
} as const;

const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email wajib diisi.')
  .max(AUTH_LIMITS.emailMax, `Email maksimal ${AUTH_LIMITS.emailMax} karakter.`)
  .pipe(z.email('Format email tidak valid.'));

export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, 'Kata sandi wajib diisi.')
    .refine((val) => val.trim().length > 0, {
      message: 'Kata sandi tidak boleh hanya berisi spasi.',
    })
    .max(
      AUTH_LIMITS.passwordMax,
      `Kata sandi maksimal ${AUTH_LIMITS.passwordMax} karakter.`,
    ),
});

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(1, 'Fullname wajib diisi.')
      .min(
        AUTH_LIMITS.nameMin,
        `Fullname minimal ${AUTH_LIMITS.nameMin} karakter.`,
      )
      .max(
        AUTH_LIMITS.nameMax,
        `Fullname maksimal ${AUTH_LIMITS.nameMax} karakter.`,
      ),
    email: emailSchema,
    password: z
      .string()
      .min(1, 'Password wajib diisi.')
      .refine((val) => val.trim().length > 0, {
        message: 'Password tidak boleh hanya berisi spasi.',
      })
      .min(
        AUTH_LIMITS.passwordMin,
        `Password minimal terdiri dari ${AUTH_LIMITS.passwordMin} karakter.`,
      )
      .max(
        AUTH_LIMITS.passwordMax,
        `Password maksimal ${AUTH_LIMITS.passwordMax} karakter.`,
      )
      .regex(/[A-Za-z]/, 'Password harus mengandung minimal 1 huruf.')
      .regex(/[0-9]/, 'Password harus mengandung minimal 1 angka.'),
    confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Konfirmasi password tidak cocok. Silakan coba lagi.',
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

export function extractFieldErrors<T extends string>(
  error: z.ZodError,
): FieldErrors<T> {
  const result: FieldErrors<T> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === 'string' && !result[key as T]) {
      result[key as T] = issue.message;
    }
  }
  return result;
}
