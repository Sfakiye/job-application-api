/**
 * A person at a company, such as a recruiter or hiring manager.
 */
export interface Contact {
  id: string;
  companyId: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Data the client sends to create a contact.
 */
export type CreateContactInput = Pick<Contact, "companyId" | "name" | "email" | "phone" | "role">;

/**
 * Data the client may send to update a contact.
 */
export type UpdateContactInput = Partial<CreateContactInput>;