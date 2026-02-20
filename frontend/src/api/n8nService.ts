import type {
    DashboardResponse,
    Email,
    SendEmailAcknowledge,
    SendEmailPayload,
    SummaryResponse
} from "../types/email.ts";

// const BASE_URL: string = import.meta.env.VITE_N8N_API_URL || "http://localhost:5678/webhook";
const BASE_URL: string = "/webhook";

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
        const result = await response.json();
        const reply = Array.isArray(result) ? result[0] : result;

        return await reply as T;
    } catch (error) {
        console.error("Erreur API n8n:", error);
        throw error;
    }
};

export const n8nService = {
    triggerDailySummary: async (): Promise<DashboardResponse> => {
        return await callWebhook<DashboardResponse>('synthesis-daily-mail');
    },

    triggerUniqueEmailSummary: async (email : Email): Promise<SummaryResponse> => {
        console.log("Sending email summary");
        return await callWebhook<SummaryResponse>('synthesis-unique-mail', email);
    },

    triggerSendEmail: async (email : SendEmailPayload): Promise<SendEmailAcknowledge> => {
        console.log("Sending email payload");
        const response = await callWebhook<SendEmailAcknowledge>('send-mail', email);
        console.log(response);
        return response;
    },
};