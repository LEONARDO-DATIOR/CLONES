test("GET para /api/v1/status deve retornar 200", async () => {
    const response = await fetch("http://localhost:3000/api/v1/status");
    console.log(response.status);
    expect(response.status).toBe(200);

    const responseBody = await response.json();

    // data/hora verificada
    const update_at = responseBody.update_at;
    const parseUpdateAt = new Date(update_at).toISOString();
    expect(update_at).toEqual(parseUpdateAt);

    // versão do postgres
    expect(responseBody.dependencies.database.version).toBe("16.0");
    expect(responseBody.dependencies.database.max_connections).toBe(100);
    expect(responseBody.dependencies.database.max_connections).toBe(100);
    expect(responseBody.dependencies.database.opened_connections).toBe(1);
});
