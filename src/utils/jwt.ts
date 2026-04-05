import jwt from "jsonwebtoken";

type TokenPayload = {
  id: number;
  email: string;
  role: string;
};

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: "1d"
  });
}