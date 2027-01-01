async function fetchAPI(key) {
    const response = await fetch(key);
    const responseBody = await response.json();
    return responseBody;
}

export default function StatusPage() {
    console.log(fetchAPI("/api/v1/status"));

    return (
        <div>
            <h1>Status Page</h1>
        </div>
    );
}
