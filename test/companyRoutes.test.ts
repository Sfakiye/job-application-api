import request from "supertest";
import app from "../src/app";
import { companyService } from "../src/api/v1/services/companyService";
import { ApiError } from "../src/api/v1/models/responseModel";

jest.mock("../src/api/v1/services/companyService");

const mockedService = companyService as jest.Mocked<typeof companyService>;

describe("Company routes", () => {
    it("POST /api/v1/companies should return 201 for valid data", async () => {
        // Arrange
        mockedService.create.mockResolvedValue("company_1" as never);

        // Act
        const res = await request(app).post("/api/v1/companies").send({ name: "Shopify" });

        // Assert
        expect(res.status).toBe(201);
        expect(res.body.data).toBe("company_1");
    });

    it("POST /api/v1/companies should return 400 when validation fails", async () => {
        // Arrange
        const invalidBody = {};

        // Act
        const res = await request(app).post("/api/v1/companies").send(invalidBody);

        // Assert
        expect(res.status).toBe(400);
        expect(mockedService.create).not.toHaveBeenCalled();
    });

    it("GET /api/v1/companies/:id should return 404 when the company does not exist", async () => {
        // Arrange
        mockedService.get.mockRejectedValue(new ApiError(404, "Company not found."));

        // Act
        const res = await request(app).get("/api/v1/companies/missing");

        // Assert
        expect(res.status).toBe(404);
    });

    it("GET an unknown route should return 404", async () => {
        // Act
        const res = await request(app).get("/api/v1/does-not-exist");

        // Assert
        expect(res.status).toBe(404);
    });
});

it("GET /api/v1/health should return 200", async () => {
    const res = await request(app).get("/api/v1/health");

    expect(res.status).toBe(200);
});

it("GET /api/v1/companies should return 200", async () => {
    mockedService.list.mockResolvedValue([] as never);

    const res = await request(app).get("/api/v1/companies");

    expect(res.status).toBe(200);
    expect(mockedService.list).toHaveBeenCalled();
});

it("PUT /api/v1/companies/c1 should return 200", async () => {
    mockedService.update.mockResolvedValue(undefined as never);

    const res = await request(app)
        .put("/api/v1/companies/c1")
        .send({ name: "New Name" });

    expect(res.status).toBe(200);
    expect(mockedService.update).toHaveBeenCalledWith(
        "c1",
        expect.objectContaining({ name: "New Name" })
    );
});

it("DELETE /api/v1/companies/c1 should return 200", async () => {
    mockedService.remove.mockResolvedValue(undefined as never);

    const res = await request(app).delete("/api/v1/companies/c1");

    expect(res.status).toBe(200);
    expect(mockedService.remove).toHaveBeenCalledWith("c1");
});