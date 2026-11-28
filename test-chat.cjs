
const payload = {
    messages: [
        {
            role: "user",
            content: "What are Saurabh's technical skills?"
        }
    ]
};

async function testChat() {
    try {
        const response = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        console.log("HTTP Status:", response.status);
        console.log("Response:", await response.text());
    } catch (error) {
        console.error("Request failed:", error);
    }
}

testChat();
