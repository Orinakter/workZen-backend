import { JwtPayload, SignOptions } from "jsonwebtoken";
import { prisma } from "../../lib/prisma";
import { ILoginUser, IRegistrationUser } from "./auth.interface";
import bcrypt from "bcrypt";
import config from "../../config/config";
import jwt from "jsonwebtoken";
import type { StringValue } from "ms";

const registerUserDB = async (body: IRegistrationUser) => {
  const { name, email, password, candidateProfile } = body;
  if (!name) {
    throw new Error("Name is Required");
  }
  if (!email) {
    throw new Error("Email is Required");
  }
  if (!password) {
    throw new Error("Password is Required");
  }

  const existUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existUser) {
    throw new Error("User Already Exists");
  }

  // Hash Password

  const hashPassword = await bcrypt.hash(password, 10);

  const result = await prisma.user.create({
    data: {
      name,
      email,
      password: hashPassword,

      candidateProfile: {
        create: {},
      },
    },
    omit: {
      password: true,
    },
  });
  return result;
};

// login User DB

const loginUserFromDB = async (body: ILoginUser) => {
  const { email, password } = body;
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new Error("User Not Found");
  }

  const isPasswordCorrect = await bcrypt.compare(password, user?.password);
  if (!isPasswordCorrect) {
    throw new Error("Password Incorrect Please Enter Valid Password");
  }

  const JwtPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  } as JwtPayload;

  const accessToken = jwt.sign(
    JwtPayload,
    config.jwt_access_secret as string,
    {
      expiresIn: config.jwt_access_expires,
    } as SignOptions,
  );

  const refreshToken = jwt.sign(
    JwtPayload,
    config.jwt_refresh_secret as string,
    {
      expiresIn: config.jwt_refresh_expires,
    } as SignOptions,
  );

  return { accessToken, refreshToken };
};

export const authService = {
  registerUserDB,
  loginUserFromDB,
};
