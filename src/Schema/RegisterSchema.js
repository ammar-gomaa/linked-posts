import * as zod from "zod";

export const schema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is required")
      .max(10, "Name can't be more than 10 letters")
      .min(3, "Name can't be less than 3 letters"),

    email: zod
      .string()
      .nonempty("Email is required")
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Email is not valid"
      ),

    password: zod
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&-+=()])(?=\S+$).{8,15}$/,
        "Password is not valid"
      ),

    rePassword: zod.string().nonempty("rePassword is required"),

    dateOfBirth: zod.coerce.date("Date is require").refine((value) => {
      const userAge = value.getFullYear();
      const now = new Date().getFullYear();

      const isAdult = now - userAge;

      return isAdult >= 18;
    }, "User age must be greater than 18 years "),

    gender: zod.string(),
  })

  .refine((date) => date.password === date.rePassword, {
    path: ["rePassword"],
    message: "rePassword must match the password",
  });
