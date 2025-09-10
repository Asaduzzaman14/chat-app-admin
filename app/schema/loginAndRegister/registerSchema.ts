import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().nonempty({ message: 'Enter your name' }),
  email: z.string().email({ message: 'Input valid email' }),
  password: z.string().nonempty({ message: 'Please enter your password' }),
  confirmPassword: z.string().min(6, { message: 'Please enter your confirm password' }),
})
