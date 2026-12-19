import { ApiError } from "../models/responseModel";
import { Contact, CreateContactInput, UpdateContactInput } from "../models/contactModel";
import * as repository from "../repositories/firestoreRepository";

const CONTACTS = "contacts";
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

export const contactService = {
  /**
   * Creates a new contact after checking its company exists.
   *
   * @param input - The validated contact data.
   * @returns The ID of the created contact.
   */
  async create(input: CreateContactInput) {
    await ensureCompanyExists(input.companyId);
    const now = new Date();
    return repository.createDocument(CONTACTS, { ...input, createdAt: now, updatedAt: now });
  },

  /**
   * Lists all contacts.
   *
   * @returns Every contact in the collection.
   */
  async list() {
    const snapshot = await repository.getDocuments(CONTACTS);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as Contact);
  },

  /**
   * Gets one contact by ID.
   *
   * @param id - The contact ID.
   * @returns The contact.
   * @throws ApiError 404 if the contact does not exist.
   */
  async get(id: string) {
    const doc = await repository.getDocumentById(CONTACTS, id);
    if (!doc) throw new ApiError(404, "Contact not found.");
    return { id: doc.id, ...doc.data() } as Contact;
  },

  /**
   * Updates a contact, checking the new company if one is given.
   *
   * @param id - The contact ID.
   * @param input - The fields to change.
   * @returns The result of the update.
   * @throws ApiError 404 if the contact does not exist.
   */
  async update(id: string, input: UpdateContactInput) {
    if (input.companyId) await ensureCompanyExists(input.companyId);
    await contactService.get(id);
    return repository.updateDocument(CONTACTS, id, { ...input, updatedAt: new Date() });
  },

  /**
   * Deletes a contact.
   *
   * @param id - The contact ID.
   * @throws ApiError 404 if the contact does not exist.
   */
  async remove(id: string) {
    await contactService.get(id);
    await repository.deleteDocument(CONTACTS, id);
  },
};