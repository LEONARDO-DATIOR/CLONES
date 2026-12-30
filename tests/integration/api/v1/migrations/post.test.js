import database from "infra/database";
import orchestrator from "tests/orchestrator.js";

beforeAll(async () => {
    await orchestrator.waitForAllServices();
    await database.query("drop schema public cascade; create schema public;");
});

describe("POST /api/v1/migrations", () => {
    describe("Usuário anonimo", () => {
        let response;
        let responseBody;

        beforeAll(async () => {
            try {
                response = await fetch(
                    "http://localhost:3000/api/v1/migrations",
                    {
                        method: "POST",
                    },
                );
                responseBody = await response.json();
            } catch (error) {
                throw new Error(
                    `Falha ao acessar a API em /api/v1/migrations: ${error.message}`,
                );
            }
        });

        test("deve retornar as migrations pendentes", async () => {
            expect(response.status).toBe(201);
            expect(Array.isArray(responseBody)).toBe(true);
            expect(responseBody.length).toBeGreaterThan(0);
        });
        test("deve retornar 0 migrations pendentes", async () => {
            const response2 = await fetch(
                "http://localhost:3000/api/v1/migrations",
                {
                    method: "POST",
                },
            );
            expect(response2.status).toBe(200);

            const response2Body = await response2.json();

            expect(Array.isArray(response2Body)).toBe(true);
            expect(response2Body.length).toBe(0);
        });
    });
});
