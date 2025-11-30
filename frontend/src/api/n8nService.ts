const BASE_URL: string = import.meta.env.VITE_N8N_API_URL || "http://localhost:5678/webhook";

const callWebhook = async <T>(endpoint: string, data?: object): Promise<T> => {
    try {
        const response = await fetch(`${BASE_URL}/${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Erreur n8n: ${response.statusText}`);
        }

        // On force le typage ici : "Je promets que le JSON est de type T"
        return await response.json() as T;
    } catch (error) {
        console.error("Erreur API n8n:", error);
        throw error;
    }
};

export const n8nService = {
    triggerDailySummary: async (): Promise<JSON> => {
        return await callWebhook<JSON>('synthesis-daily-mail');
    },
};