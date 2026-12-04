import { Router } from "express";
import { companyController } from "./company.controller";
import { auth } from "../../middleware/auth.middleware";
import { Role } from "../../../prisma/generated/prisma/enums";

const router = Router();

// Routing

router.post(
  "/create-company",

  auth(Role.ADMIN, Role.CANDIDATE, Role.RECRUITER),
  companyController.createCompany,
);

router.get("/my-company", auth(), companyController.getMyCompany);

router.patch(
  "/update-my-company",
  auth(Role.ADMIN, Role.CANDIDATE, Role.RECRUITER),
  companyController.getUpdateMyCompany,
);

router.get("/all-company", companyController.getAllCompany);

router.get("/:id", companyController.getSingleCompanyById);

router.delete(
  "/my-company",
  auth(Role.ADMIN, Role.CANDIDATE, Role.RECRUITER),
  companyController.deleteCompany,
);

export const companyRouter = router;
