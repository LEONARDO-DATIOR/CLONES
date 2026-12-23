import migrationRunner from "node-pg-migrate";
import database from "infra/database";

async function migrations(request, response) {
    const allowedMethods = ["GET", "POST"];
    if (!allowedMethods.includes(request.method)) {
        return response
            .status(405)
            .json(`Metodo ${request.method} não permitido para ${request.url}`);
    }

    let dbClient;
    try {
        dbClient = await database.getNewClient();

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

            response.status(200).json(migrations);
        }

        if (request.method === "POST") {
            const migrations = await migrationRunner({
                ...defaultMigrationsOptions,
                dryRun: false,
            });

            if (migrations.length > 0) {
                return response.status(201).json(migrations);
            }

            return response.status(200).json(migrations);
        }
    } catch (error) {
        response.status(500).json({ error: error.message });
    } finally {
        await dbClient.end();
    }
}

export default migrations;
