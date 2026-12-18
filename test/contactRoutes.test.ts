import request from "supertest";
import app from "../src/app";
import { contactService } from "../src/api/v1/services/contactService";

jest.mock("../src/api/v1/services/contactService");

const mockedService = contactService as jest.Mocked<typeof contactService>;

describe("Contact routes", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    const validContact = {
        companyId: "company_1",
        name: "John Smith",
        email: "john@example.com",
        phone: "2045551234",
        role: "Recruiter",
    };

    it("POST /api/v1/contacts should return 201 for valid data", async () => {
        mockedService.create.mockResolvedValue("contact_1" as never);

        const res = await request(app)
            .post("/api/v1/contacts")
            .send(validContact);

        expect(res.status).toBe(201);
        expect(res.body.data).toBe("contact_1");
    });

    it("POST /api/v1/contacts should return 400 when validation fails", async () => {
        const res = await request(app)
            .post("/api/v1/contacts")
            .send({
                companyId: "company_1",
                name: "John",
                email: "invalid-email",
            });

        expect(res.status).toBe(400);
        expect(mockedService.create).not.toHaveBeenCalled();
    });

    it("GET /api/v1/contacts should return 200", async () => {
        mockedService.list.mockResolvedValue([
            { id: "contact_1", ...validContact },
        ] as never);

        const res = await request(app).get("/api/v1/contacts");

        expect(res.status).toBe(200);
        expect(mockedService.list).toHaveBeenCalled();
    });

    it("PUT /api/v1/contacts/:id should return 200 for valid data", async () => {
        mockedService.update.mockResolvedValue(undefined as never);

        const res = await request(app)
            .put("/api/v1/contacts/contact_1")
            .send({ name: "John Smith Updated" });

        expect(res.status).toBe(200);
        expect(mockedService.update).toHaveBeenCalledWith(
            "contact_1",
            expect.objectContaining({ name: "John Smith Updated" })
        );
    });

    it("PUT /api/v1/contacts/:id should return 400 for invalid data", async () => {
        const res = await request(app)
            .put("/api/v1/contacts/contact_1")
            .send({ email: "not-an-email" });

        expect(res.status).toBe(400);
        expect(mockedService.update).not.toHaveBeenCalled();
    });

    it("DELETE /api/v1/contacts/:id should return 200", async () => {
        mockedService.remove.mockResolvedValue(undefined as never);

        const res = await request(app).delete(
            "/api/v1/contacts/contact_1"
        );

        expect(res.status).toBe(200);
        expect(mockedService.remove).toHaveBeenCalledWith("contact_1");
    });
});