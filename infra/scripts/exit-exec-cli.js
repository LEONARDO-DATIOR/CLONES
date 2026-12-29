const { spawn, exec } = require("node:child_process");

const args = process.argv.slice(2);

function exitExecCli() {
    const command = spawn(args.join(" "), { shell: true, stdio: "inherit" });

    process.on("SIGINT", () => {
        finallyPostgres();
    });

    command.on("close", (code) => {
        process.exitCode = code ?? 1;
        finallyPostgres();
    });

    function finallyPostgres() {
        process.stderr.write(`\n⏹️   Finalizando serviço do postgres......\n`);
        exec("npm run services:down", (error) => {
            if (error) {
                console.error(`Erro ao executar o comando: ${error.message}`);
                return;
            }
        });
    }
}

process.stderr.write(`\n\n⚙️  Executando comando no CLI ${args.join(" ")}\n\n`);
exitExecCli();
