import { ApiError } from "../models/responseModel";
import {
  JobApplication,
  CreateApplicationInput,
  UpdateApplicationInput,
} from "../models/applicationModel";
import * as repository from "../repositories/firestoreRepository";

const APPLICATIONS = "applications";
const COMPANIES = "companies";

/**
 * Throws a 400 error if the given company does not exist.
 *
 * @param companyId - ID of the company to check.
 */
const ensureCompanyExists = async (companyId: string): Promise<void> => {
  const company = await repository.getDocumentById(COMPANIES, companyId);
  if (!company) throw new ApiError(400, "The selected company does not exist.");
};

export const applicationService = {
  /**
   * Creates a new application after checking its company exists.
   *
   * @param input - The validated application data.
   * @returns The created application, including its ID.
   */
  async create(input: CreateApplicationInput) {
    await ensureCompanyExists(input.companyId);
    const now = new Date();
    return repository.createDocument(APPLICATIONS, { ...input, createdAt: now, updatedAt: now });
  },

  /**
   * Lists applications, optionally filtered by stage and archived status.
   *
   * @param filters - Optional stage and archived filters.
   * @returns The matching applications.
   */
    async list(filters: { stage?: string; archived?: boolean }) {
    const snapshot = await repository.getDocuments(APPLICATIONS);
    const all = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as JobApplication);
    return all.filter(
      (app) =>
        (filters.stage === undefined || app.stage === filters.stage) &&
                (filters.archived === undefined || app.isArchived === filters.archived),
    );
  },

  /**
   * Gets one application by ID.
   *
   * @param id - The application ID.
   * @returns The application.
   * @throws ApiError 404 if the application does not exist.
   */
    async get(id: string) {
    const doc = await repository.getDocumentById(APPLICATIONS, id);
    if (!doc) throw new ApiError(404, "Application not found.");
    return { id: doc.id, ...doc.data() } as JobApplication;
  },

  /**
   * Updates an application, checking the new company if one is given.
   *
   * @param id - The application ID.
   * @param input - The fields to change.
   * @returns The updated application.
   * @throws ApiError 404 if the application does not exist.
   */
  async update(id: string, input: UpdateApplicationInput) {
    if (input.companyId) await ensureCompanyExists(input.companyId);
    await applicationService.get(id);
    return repository.updateDocument(APPLICATIONS, id, { ...input, updatedAt: new Date() });
  },

  /**
   * Deletes an application.
   *
   * @param id - The application ID.
   * @throws ApiError 404 if the application does not exist.
   */
  async remove(id: string) {
    await applicationService.get(id);
    await repository.deleteDocument(APPLICATIONS, id);
  },
};