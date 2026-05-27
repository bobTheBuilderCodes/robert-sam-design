import { Request, Response } from "express";
import { z } from "zod";
import { User } from "../models/User.js";
import { signAdminToken } from "../services/token.service.js";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export async function login(request: Request, response: Response) {
  const { email, password } = loginSchema.parse(request.body);
  const user = await User.findOne({ email });

  if (!user) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  const isValid = await user.comparePassword(password);

  if (!isValid) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  const token = signAdminToken({
    userId: user._id.toString(),
    email: user.email
  });

  return response.json({
    token,
    user: {
      email: user.email,
      name: user.name
    }
  });
}
