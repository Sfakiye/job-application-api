import { companyService } from "../src/api/v1/services/companyService";
import * as repository from "../src/api/v1/repositories/firestoreRepository";

jest.mock("../src/api/v1/repositories/firestoreRepository");

const mockedRepo = repository as jest.Mocked<typeof repository>;

const fakeDoc = (id: string, data: object) => ({ id, data: () => data });

describe("companyService", () => {
    it("create should save the company with timestamps and return its id", async () => {
        // Arrange
        mockedRepo.createDocument.mockResolvedValue("company_1" as never);

        // Act
        const result = await companyService.create({ name: "Shopify" } as never);

        // Assert
        expect(mockedRepo.createDocument).toHaveBeenCalledWith(
            "companies",
            expect.objectContaining({ name: "Shopify", createdAt: expect.any(Date), updatedAt: expect.any(Date) }),
        );
        expect(result).toBe("company_1");
    });

    it("get should throw a 404 ApiError when the company does not exist", async () => {
        // Arrange
        mockedRepo.getDocumentById.mockResolvedValue(null as never);

        // Act & Assert
        await expect(companyService.get("missing")).rejects.toMatchObject({ statusCode: 404 });
    });

    it("get should return the company when it exists", async () => {
        // Arrange
        mockedRepo.getDocumentById.mockResolvedValue(fakeDoc("company_1", { name: "Shopify" }) as never);

        // Act
        const result = await companyService.get("company_1");

        // Assert
        expect(result).toEqual({ id: "company_1", name: "Shopify" });
    });
});

it("list should return all companies", async () => {
    mockedRepo.getDocuments.mockResolvedValue({
        docs: [
            fakeDoc("c1", {}),
            fakeDoc("c2", {}),
        ],
    } as never);

    const result = await companyService.list();

    expect(result).toHaveLength(2);
    expect(mockedRepo.getDocuments).toHaveBeenCalledWith("companies");
});

it("update should update an existing company", async () => {
    mockedRepo.getDocumentById.mockResolvedValue(
        fakeDoc("c1", { name: "Shopify" }) as never
    );

    mockedRepo.updateDocument.mockResolvedValue(undefined as never);

    await companyService.update("c1", { name: "New Name" });

    expect(mockedRepo.updateDocument).toHaveBeenCalledWith(
        "companies",
        "c1",
        expect.objectContaining({
            name: "New Name",
            updatedAt: expect.any(Date),
        })
    );
});

it("remove should delete an existing company", async () => {
    mockedRepo.getDocumentById.mockResolvedValue(
        fakeDoc("c1", { name: "Shopify" }) as never
    );

    mockedRepo.deleteDocument.mockResolvedValue(undefined as never);

    await companyService.remove("c1");

    expect(mockedRepo.deleteDocument).toHaveBeenCalledWith(
        "companies",
        "c1"
    );
});