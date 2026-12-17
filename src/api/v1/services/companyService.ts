import { ApiError } from "../models/responseModel";
import { Company, CreateCompanyInput, UpdateCompanyInput } from "../models/companyModel";
import * as repository from "../repositories/firestoreRepository";

const COMPANIES = "companies";

export const companyService = {
  /**
   * Creates a new company.
   *
   * @param input - The validated company data.
   * @returns The created company.
   */
  create: (input: CreateCompanyInput) =>
    repository.createDocument(COMPANIES, { ...input, createdAt: new Date(), updatedAt: new Date() }),

  /**
   * Lists all companies.
   *
   * @returns Every company in the collection.
   */
  async list() {
    const snapshot = await repository.getDocuments(COMPANIES);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Company);
  },

  /**
   * Gets one company by ID.
   *
   * @param id - The company ID.
   * @returns The company.
   * @throws ApiError 404 if the company does not exist.
   */
  async get(id: string) {
    const doc = await repository.getDocumentById(COMPANIES, id);
    if (!doc) throw new ApiError(404, "Company not found.");
    return { id: doc.id, ...doc.data() } as Company;
  },

  /**
   * Updates a company.
   *
   * @param id - The company ID.
   * @param input - The fields to change.
   * @returns The result of the update.
   * @throws ApiError 404 if the company does not exist.
   */
  async update(id: string, input: UpdateCompanyInput) {
    await companyService.get(id);
    return repository.updateDocument(COMPANIES, id, { ...input, updatedAt: new Date() });
  },

  /**
   * Deletes a company.
   *
   * @param id - The company ID.
   * @throws ApiError 404 if the company does not exist.
   */
  async remove(id: string) {
    await companyService.get(id);
    await repository.deleteDocument(COMPANIES, id);
  },
};