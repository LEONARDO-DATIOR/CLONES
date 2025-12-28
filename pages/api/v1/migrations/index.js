import migrationRunner from "node-pg-migrate";
import { join } from "node:path";
import database from "infra/database.js";

export default async function migrations(request, response) {
    const dbClient = await database.getNewClient();

    const defaultMigrationOptions = {
        dbClient: dbClient,
        dir: join("infra", "migrations"),
        dryRun: true,
        direction: "up",
        verbose: true,
        migrationsTable: "pgmigrations",
    };

    if (request.method === "POST") {
        const migrateMigrations = await migrationRunner({
            ...defaultMigrationOptions,
            dryRun: false,
        });
        await dbClient.end();

        if (migrateMigrations.length > 0) {
            return response.status(201).json(migrateMigrations);
        }
        return response.status(200).json(migrateMigrations);
    } else if (request.method === "GET") {
        const padingMigrations = await migrationRunner({
            ...defaultMigrationOptions,
        });
        await dbClient.end();
        return response.status(200).json(padingMigrations);
    }

    return response.status(405).end();
}
