import z from 'zod';

export const passwordValidation = z.string().refine(
  (value) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s]).{6,}$/;
    return regex.test(value);
  },
  {
    message:
      'Password must be at least 6 characters and include at least one uppercase letter, one lowercase letter, one number, and one special character.',
  },
);

export const registerUserSchema = z
  .object({
    email: z.email(),
    name: z.string().min(2, 'Name must be at least 2 characters'),
    password: passwordValidation,
    passwordConfirm: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.passwordConfirm) {
      ctx.addIssue({
        message: 'Passwords do not match',
        path: ['passwordConfirm'],
        code: 'custom',
      });
    }
  });
