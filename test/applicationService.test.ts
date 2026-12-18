import { applicationService } from "../src/api/v1/services/applicationService";
import * as repository from "../src/api/v1/repositories/firestoreRepository";

jest.mock("../src/api/v1/repositories/firestoreRepository");

const mockedRepo = repository as jest.Mocked<typeof repository>;

const fakeDoc = (id: string, data: object) => ({
    id,
    data: () => data,
});

describe("applicationService", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // Test 1: Create application with missing company
    it("create should throw a 400 error when the company does not exist", async () => {
        // Arrange
        mockedRepo.getDocumentById.mockResolvedValue(null as never);

        // Act & Assert
        await expect(
            applicationService.create({
                companyId: "missing_company",
                jobTitle: "Software Developer",
            } as never),
        ).rejects.toMatchObject({
            statusCode: 400,
        });
    });

    // Test 2: Create application with valid company
    it("create should save an application when the company exists", async () => {
        // Arrange
        mockedRepo.getDocumentById.mockResolvedValue(
            fakeDoc("company_1", { name: "Shopify" }) as never,
        );

        mockedRepo.createDocument.mockResolvedValue(
            "application_1" as never,
        );

        // Act
        await applicationService.create({
            companyId: "company_1",
            jobTitle: "Software Developer",
            stage: "applied",
        } as never);

        // Assert
        expect(mockedRepo.createDocument).toHaveBeenCalledWith(
            "applications",
            expect.objectContaining({
                companyId: "company_1",
                jobTitle: "Software Developer",
            }),
        );
    });

    // Test 3: List applications by stage
    it("list should return applications matching the requested stage", async () => {
        // Arrange
        mockedRepo.getDocuments.mockResolvedValue({
            docs: [
                fakeDoc("app_1", {
                    jobTitle: "Software Developer",
                    stage: "applied",
                }),
                fakeDoc("app_2", {
                    jobTitle: "Web Developer",
                    stage: "interview",
                }),
            ],
        } as never);

        // Act
        const result = await applicationService.list({
            stage: "applied",
        });

        // Assert
        expect(result).toHaveLength(1);
        expect(result[0]).toMatchObject({
            id: "app_1",
            stage: "applied",
        });
    });

    // Test 4: Get application that does not exist
    it("get should throw a 404 error when the application does not exist", async () => {
        // Arrange
        mockedRepo.getDocumentById.mockResolvedValue(null as never);

        // Act & Assert
        await expect(
            applicationService.get("missing_application"),
        ).rejects.toMatchObject({
            statusCode: 404,
        });
    });
});