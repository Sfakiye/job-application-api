import { contactService } from "../src/api/v1/services/contactService";
import * as repository from "../src/api/v1/repositories/firestoreRepository";

jest.mock("../src/api/v1/repositories/firestoreRepository");

const mockedRepo = repository as jest.Mocked<typeof repository>;

const fakeDoc = (id: string, data: object) => ({
    id,
    data: () => data,
});

describe("contactService", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // Test 1: Create contact with missing company
    it("create should throw a 400 error when the company does not exist", async () => {
        // Arrange
        mockedRepo.getDocumentById.mockResolvedValue(null as never);

        // Act & Assert
        await expect(
            contactService.create({
                companyId: "missing_company",
                name: "John Smith",
                email: "john@example.com",
                role: "Recruiter",
            } as never),
        ).rejects.toMatchObject({
            statusCode: 400,
        });
    });

    // Test 2: Create contact with valid company
    it("create should save the contact when the company exists", async () => {
        // Arrange
        mockedRepo.getDocumentById.mockResolvedValue(
            fakeDoc("company_1", { name: "Shopify" }) as never,
        );

        mockedRepo.createDocument.mockResolvedValue(
            "contact_1" as never,
        );

        // Act
        await contactService.create({
            companyId: "company_1",
            name: "John Smith",
            email: "john@example.com",
            role: "Recruiter",
        } as never);

        // Assert
        expect(mockedRepo.createDocument).toHaveBeenCalledWith(
            "contacts",
            expect.objectContaining({
                companyId: "company_1",
                name: "John Smith",
                email: "john@example.com",
                role: "Recruiter",
            }),
        );
    });

    // Test 3: Get contact that does not exist
    it("get should throw a 404 error when the contact does not exist", async () => {
        // Arrange
        mockedRepo.getDocumentById.mockResolvedValue(null as never);

        // Act & Assert
        await expect(
            contactService.get("missing_contact"),
        ).rejects.toMatchObject({
            statusCode: 404,
        });
    });
});