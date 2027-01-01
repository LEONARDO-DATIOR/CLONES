import useSWR from "swr";

async function fetchAPI(key) {
    const response = await fetch(key);
    const responseBody = await response.json();
    return responseBody;
}

export default function StatusPage() {
    const { data, isLoading } = useSWR("/api/v1/status", fetchAPI, {
        refreshInterval: 2000,
    });

    const loadingMessage = isLoading ? "Carregando..." : "";

    return (
        <>
            <h1>Status Page</h1>
            <div>
                <h2>Atualização: </h2>
                <p>
                    Atualização:{" "}
                    {loadingMessage ||
                        new Date(data?.update_at).toLocaleString("pt-BR")}
                </p>
                <h2>Banco de dados: </h2>
                <p>
                    Versão do banco de dados:{" "}
                    {data?.database?.version || "Carregando..."}
                </p>
                <p>
                    Máximo de conexões:{" "}
                    {data?.database?.max_connections || "Carregando..."}
                </p>
                <p>
                    Conexões abertas:{" "}
                    {data?.database?.opened_connections || "Carregando..."}
                </p>
            </div>
        </>
    );
}
