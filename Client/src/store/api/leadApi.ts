import { apiSlice } from "../api";
import type { Lead } from "@/types";

export const leadApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getLeads: builder.query<{
      success: boolean;
      data: Lead[];
      meta: { total: number; page: number; limit: number; totalPages: number };
    }, Record<string, string>>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (value) searchParams.set(key, value);
        });
        return `/leads?${searchParams.toString()}`;
      },
      providesTags: ["Lead"],
    }),

    getLeadById: builder.query<{ success: boolean; data: Lead }, string>({
      query: (id) => `/leads/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Lead", id }],
    }),

    createLead: builder.mutation<{ success: boolean; data: Lead }, Partial<Lead>>({
      query: (body) => ({ url: "/leads", method: "POST", body }),
      invalidatesTags: ["Lead"],
    }),

    updateLead: builder.mutation<{ success: boolean; data: Lead }, { id: string; data: Partial<Lead> }>({
      query: ({ id, data }) => ({ url: `/leads/${id}`, method: "PUT", body: data }),
      invalidatesTags: ["Lead"],
    }),

    addLeadActivity: builder.mutation<{ success: boolean }, { leadId: string; type: string; title: string; notes?: string }>({
      query: ({ leadId, ...body }) => ({ url: `/leads/${leadId}/activities`, method: "POST", body }),
      invalidatesTags: ["Lead"],
    }),

    deleteLead: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/leads/${id}`, method: "DELETE" }),
      invalidatesTags: ["Lead"],
    }),
  }),
});

export const {
  useGetLeadsQuery,
  useGetLeadByIdQuery,
  useCreateLeadMutation,
  useUpdateLeadMutation,
  useAddLeadActivityMutation,
  useDeleteLeadMutation,
} = leadApi;
