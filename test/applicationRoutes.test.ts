import request from "supertest";
import app from "../src/app";
import { applicationService } from "../src/api/v1/services/applicationService";

jest.mock("../src/api/v1/services/applicationService");

const mockedService = applicationService as jest.Mocked<typeof applicationService>;

describe("Application routes", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    const validApplication = {
        companyId: "company_1",
        jobTitle: "Software Developer",
        jobLocation: "Winnipeg, MB",
        jobPostingUrl: "https://example.com/jobs/software-developer",
        description: "Develop and maintain web applications.",
        level: "Junior",
        mode: "Hybrid",
        stage: "Applied",
        postingDate: "2026-12-01",
        appliedDate: "2026-12-05",
        notes: "Application submitted online.",
    };

    it("POST /api/v1/applications should return 201 for valid data", async () => {
        mockedService.create.mockResolvedValue("application_1" as never);

        const res = await request(app)
            .post("/api/v1/applications")
            .send(validApplication);

        expect(res.status).toBe(201);
        expect(res.body.data).toBe("application_1");
    });

    it("POST /api/v1/applications should return 400 when validation fails", async () => {
        const invalidApplication = {
            companyId: "company_1",
            jobTitle: "A",
            jobPostingUrl: "not-a-valid-url",
            level: "Expert",
            mode: "Work from home",
        };

        const res = await request(app)
            .post("/api/v1/applications")
            .send(invalidApplication);

        expect(res.status).toBe(400);
        expect(mockedService.create).not.toHaveBeenCalled();
    });

    it("GET /api/v1/applications should return 200", async () => {
        mockedService.list.mockResolvedValue([
            { id: "application_1", ...validApplication },
        ] as never);

        const res = await request(app).get("/api/v1/applications");

        expect(res.status).toBe(200);
        expect(mockedService.list).toHaveBeenCalled();
    });

    it("PUT /api/v1/applications/:id should return 200 for valid data", async () => {
        mockedService.update.mockResolvedValue(undefined as never);

        const res = await request(app)
            .put("/api/v1/applications/application_1")
            .send({
                jobTitle: "Senior Software Developer",
                stage: "First Interview",
            });

        expect(res.status).toBe(200);
        expect(mockedService.update).toHaveBeenCalledWith(
            "application_1",
            expect.objectContaining({
                jobTitle: "Senior Software Developer",
                stage: "First Interview",
            })
        );
    });

    it("PUT /api/v1/applications/:id should return 400 for invalid data", async () => {
        const res = await request(app)
            .put("/api/v1/applications/application_1")
            .send({
                jobTitle: "A",
                mode: "Invalid Mode",
            });

        expect(res.status).toBe(400);
        expect(mockedService.update).not.toHaveBeenCalled();
    });

    it("DELETE /api/v1/applications/:id should return 200", async () => {
        mockedService.remove.mockResolvedValue(undefined as never);

        const res = await request(app).delete(
            "/api/v1/applications/application_1"
        );

        expect(res.status).toBe(200);
        expect(mockedService.remove).toHaveBeenCalledWith("application_1");
    });
});