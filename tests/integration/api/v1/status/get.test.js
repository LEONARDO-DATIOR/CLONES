import orchestrator from "tests/orchestrator.js";

beforeAll(async () => {
    await orchestrator.waitForAllServices();
});

test("GET para /api/v1/status deve retornar 200", async () => {
    const response = await fetch("http://localhost:3000/api/v1/status");
    const responseBody = await response.json();

    expect(response.status).toBe(200);

    expect(responseBody.update_at).toBeDefined();
    const parsedUpdateAt = new Date(responseBody.update_at).toISOString();
    expect(responseBody.update_at).toEqual(parsedUpdateAt);

    expect(responseBody.database.version).toEqual("16.0");
    expect(responseBody.database.max_connections).toEqual(100);
    expect(responseBody.database.opened_connections).toEqual(1);
});
