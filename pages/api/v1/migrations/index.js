import migrationRunner from "node-pg-migrate";
import database from "infra/database";

async function migrations(request, response) {
    const dbClient = await database.getNewClient();

    const defaultMigrationsOptions = {
        dbClient: dbClient,
        dir: "infra/migrations",
        dryRun: true,
        direction: "up",
        verbose: true,
        migrationsTable: "pgmigrations",
    };

    if (request.method === "GET") {
        const migrations = await migrationRunner({
            ...defaultMigrationsOptions,
            dryRun: true,
        });
        await dbClient.end();

        response.status(200).json(migrations);
    }

    if (request.method === "POST") {
        const migrations = await migrationRunner({
            ...defaultMigrationsOptions,
            dryRun: false,
        });
        await dbClient.end();

        if (migrations.length > 0) {
            response.status(201).json(migrations);
        }

        response.status(200).json(migrations);
    }
}

export default migrations;
