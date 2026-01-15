import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type ContactInput, type FaqResponse, type FeatureResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

// ============================================
// CONTENT HOOKS
// ============================================

export function useFaqs() {
  return useQuery<FaqResponse>({
    queryKey: [api.faqs.list.path],
    queryFn: async () => {
      const res = await fetch(api.faqs.list.path);
      if (!res.ok) throw new Error("Failed to fetch FAQs");
      const data = await res.json();
      return api.faqs.list.responses[200].parse(data);
    },
  });
}

export function useFeatures() {
  return useQuery<FeatureResponse>({
    queryKey: [api.features.list.path],
    queryFn: async () => {
      const res = await fetch(api.features.list.path);
      if (!res.ok) throw new Error("Failed to fetch features");
      const data = await res.json();
      return api.features.list.responses[200].parse(data);
    },
  });
}

export function useSubmitContact() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: ContactInput) => {
      const validated = api.contact.submit.input.parse(data);
      const res = await fetch(api.contact.submit.path, {
        method: api.contact.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
           const error = api.contact.submit.responses[400].parse(await res.json());
           throw new Error(error.message);
        }
        throw new Error("Failed to submit request");
      }
      return api.contact.submit.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Request Received!",
        description: "Our brand audit team will be in touch shortly.",
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
