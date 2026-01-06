async function compare() {
    const prompt = document.getElementById("prompt").value;

    try {
        const response = await fetch("/compare", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt })
        });

        const data = await response.json();

        document.getElementById("openai").innerText = data.OpenAI;
        document.getElementById("claude").innerText = data.Claude;
        document.getElementById("gemini").innerText = data.Gemini;

    } catch (error) {
        alert("Error connecting to backend");
        console.error(error);
    }
}

