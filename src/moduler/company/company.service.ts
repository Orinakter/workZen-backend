import { prisma } from "../../lib/prisma";
import { ICreateCompany, IUpdateCompany } from "./company.interface";

// Create Company
const createCompanyIntoDB = async (body: ICreateCompany, id: string) => {
  const { name, description, website, logo, location, industry } = body;

  // Check company name
  if (!name || !name.trim()) {
    throw new Error("Company Name is required");
  }

  // Check user
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  // Check existing company
  const existingCompany = await prisma.company.findUnique({
    where: {
      recruiterId: id,
    },
  });

  if (existingCompany) {
    throw new Error("You have already created a company");
  }

  // Create company
  const result = await prisma.company.create({
    data: {
      name: name.trim(),
      description,
      website,
      logo,
      location,
      industry,
      recruiterId: id,
    },
  });

  return result;
};

// get my company from DB

const getMyCompanyFromDB = async (id: string) => {
  // check user
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });
  if (!user) {
    throw new Error("User not found");
  }

  // find my company

  const result = await prisma.company.findUnique({
    where: {
      recruiterId: id,
    },
  });

  return result;
};

// get update my company from DB

const getUpdateMyCompanyFromDB = async (body: IUpdateCompany, id: string) => {
  const { name, description, website, logo, location, industry } = body;

  // check user

  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  // check company

  const exitsCompany = await prisma.company.findUnique({
    where: {
      recruiterId: id,
    },
  });

  if (!exitsCompany) {
    throw new Error("Company not found");
  }

  // Check empty body

  // update company

  const result = await prisma.company.update({
    where: {
      recruiterId: id,
    },
    data: {
      name,
      description,
      website,
      logo,
      location,
      industry,
    },
  });

  return result;
};

// get all company from DB

const getAllCompanyFromDB = async () => {
  const result = await prisma.company.findMany();
  return result;
};

// get single company by id from DB

const getSingleCompanyByIdFromDB = async (id: string) => {
  const result = await prisma.company.findUnique({
    where: {
      id,
    },
  });
  return result;
};

// delete company from DB

const deleteCompany = async (id: string) => {
  const existingCompany = await prisma.company.findUnique({
    where: {
      recruiterId: id,
    },
  });
  if (!existingCompany) {
    throw new Error("Company not found");
  }

  const result = await prisma.company.delete({
    where: {
      id: existingCompany.id,
    },
  });

  return result;
};

export const companyService = {
  createCompanyIntoDB,
  getMyCompanyFromDB,
  getUpdateMyCompanyFromDB,
  getAllCompanyFromDB,
  getSingleCompanyByIdFromDB,
  deleteCompany,
};
