const request = require("supertest");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

// Use mongodb-memory-server for test DB (avoids touching production data)
const { MongoMemoryServer } = require("mongodb-memory-server");

// Import app after env vars are set
process.env.JWT_SECRET = "test_secret_key";

const app = require("../server"); // server.js creates the express app but also connects DB

// Since server.js calls connectDB() and app.listen(), we need to be careful.
// Better to build a test app in a beforeAll, but for simplicity we'll use the existing app.

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe("Authentication API Tests", () => {
    const BASE_URL = "/api/auth";

    describe("Registration", () => {
        test("Student registration succeeds", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/register`)
                .send({
                    name: "Test Student",
                    rollNo: "123456",
                    email: "student@test.com",
                    password: "password123",
                    role: "student"
                });
            expect(res.status).toBe(201);
            expect(res.body.msg).toBe("User registered successfully");
        });

        test("Faculty registration succeeds", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/register`)
                .send({
                    name: "Test Faculty",
                    rollNo: "F123",
                    email: "faculty@test.com",
                    password: "password123",
                    role: "faculty"
                });
            expect(res.status).toBe(201);
            expect(res.body.msg).toBe("User registered successfully");
        });

        test("Duplicate registration fails", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/register`)
                .send({
                    name: "Test Student",
                    rollNo: "123456",
                    email: "student@test.com",
                    password: "password123",
                    role: "student"
                });
            expect(res.status).toBe(409);
            expect(res.body.msg).toBe("Email already registered");
        });

        test("Invalid email fails", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/register`)
                .send({
                    name: "Bad Email",
                    rollNo: "BAD1",
                    email: "invalid-email",
                    password: "password123",
                    role: "student"
                });
            expect(res.status).toBe(400);
            expect(res.body.msg).toBe("Invalid email format");
        });

        test("Weak password fails", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/register`)
                .send({
                    name: "Weak Pass",
                    rollNo: "WEAK1",
                    email: "weak@test.com",
                    password: "short",
                    role: "student"
                });
            expect(res.status).toBe(400);
            expect(res.body.msg).toBe("Password must be at least 8 characters");
        });

        test("Missing required fields fails", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/register`)
                .send({ name: "Incomplete", role: "student" });
            expect(res.status).toBe(400);
            expect(res.body.msg).toBe("All fields are required");
        });
    });

    describe("Login", () => {
        test("Student login with roll number and correct password", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/login`)
                .send({ rollNo: "123456", password: "password123" });
            expect(res.status).toBe(200);
            expect(res.body.token).toBeDefined();
            expect(res.body.role).toBe("student");
        });

        test("Faculty login with email and correct password", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/login`)
                .send({ email: "faculty@test.com", password: "password123" });
            expect(res.status).toBe(200);
            expect(res.body.token).toBeDefined();
            expect(res.body.role).toBe("faculty");
        });

        test("Incorrect password fails", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/login`)
                .send({ rollNo: "123456", password: "wrongpass" });
            expect(res.status).toBe(401);
            expect(res.body.msg).toBe("Invalid credentials");
        });

        test("Nonexistent user returns same generic error", async () => {
            const res = await request(app)
                .post(`${BASE_URL}/login`)
                .send({ rollNo: "nonexistent", password: "somepass" });
            expect(res.status).toBe(404);
            expect(res.body.msg).toBe("User not found");
        });
    });

    describe("Protected Routes & Auth Middleware", () => {
        test("Missing JWT returns 401", async () => {
            const res = await request(app)
                .get(`${BASE_URL}/profile`);
            expect(res.status).toBe(401);
            expect(res.body.msg).toBe("No token");
        });

        test("Invalid JWT returns 401", async () => {
            const res = await request(app)
                .get(`${BASE_URL}/profile`)
                .set("Authorization", "Bearer invalidtoken");
            expect(res.status).toBe(401);
            expect(res.body.msg).toBe("Invalid token");
        });

        test("Expired JWT returns 401", async () => {
            const expiredToken = jwt.sign(
                { id: "123", role: "student" },
                process.env.JWT_SECRET,
                { expiresIn: "-1h" }
            );
            const res = await request(app)
                .get(`${BASE_URL}/profile`)
                .set("Authorization", `Bearer ${expiredToken}`);
            expect(res.status).toBe(401);
            expect(res.body.msg).toBe("Invalid token");
        });

        test("Valid JWT passes auth middleware", async () => {
            const token = jwt.sign(
                { id: "123", role: "student" },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );
            const res = await request(app)
                .get(`${BASE_URL}/profile`)
                .set("Authorization", `Bearer ${token}`);
            expect(res.status).toBe(200);
            expect(res.body.msg).toBe("Protected route");
        });

        test("Student cannot access faculty-only route", async () => {
            // First get student token
            const loginRes = await request(app)
                .post(`${BASE_URL}/login`)
                .send({ rollNo: "123456", password: "password123" });
            const token = loginRes.body.token;

            // Try to create an announcement (faculty only)
            const res = await request(app)
                .post("/api/announcements")
                .set("Authorization", `Bearer ${token}`)
                .send({ subject: "test", description: "test" });
            expect(res.status).toBe(403);
            expect(res.body.msg).toBe("Faculty only");
        });

        test("Faculty can access faculty-only route", async () => {
            // Login as faculty
            const loginRes = await request(app)
                .post(`${BASE_URL}/login`)
                .send({ email: "faculty@test.com", password: "password123" });
            const token = loginRes.body.token;

            // Try to create an announcement
            const res = await request(app)
                .post("/api/announcements")
                .set("Authorization", `Bearer ${token}`)
                .send({ subject: "test", description: "test" });
            expect(res.status).toBe(200);
            expect(res.body.subject).toBe("test");
        });
    });
});

// Profile API endpoint test
describe("Profile API", () => {
    test("GET /api/auth/profile requires auth", async () => {
        const request = require("supertest");
        const app = require("../server");
        const res = await request(app).get("/api/auth/profile");
        expect(res.status).toBe(401);
    });
});
