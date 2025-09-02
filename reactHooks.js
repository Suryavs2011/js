import { useState } from "https://esm.sh/react@19.1.1";

function useSuryaAI() {
const [response, setResponse] = useState("");
const askQuestion = async (question) => {
setResponse("Surya-AI is typing...");
try {
const res = await fetch("https://api.suryavs.net.in/getTextFromAI?q=" + encodeURIComponent(question));
const data = await res.json();
setResponse("Surya-AI: "+data.message);
} catch (err) {
setResponse("Error: "+err.message);
}
};
return [response, askQuestion];
}

export { useSuryaAI };