import database from "infra/database";
import orchestrator from "tests/orchestrator.js";

beforeAll(async () => {
    await orchestrator.waitForAllServices();
    await database.query("drop schema public cascade; create schema public;");
    await orchestrator.migrateRunner();
});

describe("GET /api/v1/migrations", () => {
    describe("Usuário anonimo", () => {
        let response;
        let responseBody;

        beforeAll(async () => {
            try {
                response = await fetch(
                    "http://localhost:3000/api/v1/migrations",
                );
                responseBody = await response.json();
            } catch (error) {
                throw new Error(
                    `Falha ao acessar a API em /api/v1/migrations: ${error.message}`,
                );
            }
        });

        test("deve retornar 200", () => {
            expect(response.status).toBe(200);
        });
        test("deve retornar um array com 0 migrações", () => {
            expect(Array.isArray(responseBody)).toBe(true);
            expect(responseBody.length).toBe(0);
        });
    });
});
