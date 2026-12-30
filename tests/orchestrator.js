import retry from "async-retry";
import migrationRunner from "node-pg-migrate";
import database from "infra/database";

async function waitForAllServices() {
    await waitForWebServer();

    async function waitForWebServer() {
        return retry(fetchStatusPage, {
            retries: 100,
            maxTimeout: 1000,
        });

        async function fetchStatusPage() {
            const response = await fetch("http://localhost:3000/api/v1/status");

            if (response.status !== 200) {
                throw Error();
            }
        }
    }
}

async function migrateRunner() {
    const dbClient = await database.getNewClient();

    await migrationRunner({
        dbClient: dbClient,
        dir: "infra/migrations",
        dryRun: false,
        direction: "up",
        verbose: true,
        log: () => {},
        migrationsTable: "pgmigrations",
    });

    return dbClient.end();
}

const orchestrator = {
    waitForAllServices,
    migrateRunner,
};
export default orchestrator;
