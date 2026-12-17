export interface Company {
  id: string;
  userId: string;
  name: string;
  industry?: string;
  website?: string;
  location?: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateCompanyInput = Pick<Company, "name"> &
  Partial<Pick<Company, "industry" | "website" | "location">>;

export type UpdateCompanyInput = Partial<CreateCompanyInput>;