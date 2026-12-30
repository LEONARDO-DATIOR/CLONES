import orchestrator from "tests/orchestrator.js";

beforeAll(async () => {
    await orchestrator.waitForAllServices();
});

describe("GET /api/v1/status", () => {
    describe("Usuário anonimo", () => {
        let response;
        let responseBody;

        beforeAll(async () => {
            try {
                response = await fetch("http://localhost:3000/api/v1/status");
                responseBody = await response.json();
            } catch (error) {
                throw new Error(
                    `Falha ao acessar a API em /api/v1/status: ${error.message}`,
                );
            }
        });

        test("deve retornar 200", () => {
            expect(response.status).toBe(200);
        });
        test("deve retornar a data de atualização no formato correto", () => {
            expect(responseBody.update_at).toBeDefined();
            const parsedUpdateAt = new Date(
                responseBody.update_at,
            ).toISOString();
            expect(responseBody.update_at).toEqual(parsedUpdateAt);
        });
        test("deve retornar a versão do banco de dados 16.0", () => {
            expect(responseBody.database.version).toEqual("16.0");
        });
        test("deve retornar max_connections igual a 100", () => {
            expect(responseBody.database.max_connections).toEqual(100);
        });
        test("deve retornar opened_connections igual a 1", () => {
            expect(responseBody.database.opened_connections).toEqual(1);
        });
    });
});
