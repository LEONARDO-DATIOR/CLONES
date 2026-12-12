import database from "/infra/database.js";

async function status(request, response) {
    const versionPostgres = await database.query("SHOW server_version;");
    const maxConnections = await database.query("SHOW max_connections");

    const dataBase = process.env.POSTGRES_DB;
    const openedConnections = await database.query({
        text: "select * from pg_stat_activity where datname = $1",
        values: [dataBase],
    });

    const updateAt = new Date().toISOString();

    response.status(200).json({
        update_at: updateAt,
        database: {
            version: versionPostgres.rows[0].server_version,
            max_connections: parseInt(maxConnections.rows[0].max_connections),
            opened_connections: openedConnections.rows.length,
        },
    });
}

export default status;
