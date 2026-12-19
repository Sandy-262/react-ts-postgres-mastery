import { z } from 'zod';

// One contract -> Runtime validation (@Valid) + Compile-time TypeScript type!
export const CreateEnrollmentSchema = z.object({
  studentId: z.coerce.number().int().positive(),
  courseId: z.coerce.number().int().positive(),
});

export type CreateEnrollmentInput = z.infer<typeof CreateEnrollmentSchema>;
