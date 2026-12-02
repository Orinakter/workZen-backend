import {Router} from "express";
import { auth } from "../../middleware/auth.middleware";
import { Role } from "../../../prisma/generated/prisma/enums";
import { userController } from "./user.controller";

const router = Router();

// routing

router.get("/me",auth(Role.ADMIN,Role.CANDIDATE,Role.RECRUITER),userController.getMyProfile);

export const userRouter = router;