import { useQuery } from '@tanstack/react-query';
import { n8nService } from '../api/n8nService';
import { Email } from '../types/email.ts';

export const useEmailSynthesis = (email: Email | null) => {
    return useQuery({
        queryKey: ['synthesis', email?.id],
        
        queryFn: () => {
            if (!email) throw new Error("Pas d'email");
            return n8nService.triggerUniqueEmailSummary(email);
        },

        enabled: !!email?.id,
        staleTime: Infinity,
        gcTime: 1000 * 60 * 10,
    });
};