import { apiSlice } from "../api";
import type { Property } from "@/types";

export const propertyApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPublicProperties: builder.query<{
      success: boolean;
      data: Property[];
      meta: { total: number; page: number; limit: number; totalPages: number; hasNext: boolean; hasPrev: boolean };
    }, Record<string, string>>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (value) searchParams.set(key, value);
        });
        return `/properties?${searchParams.toString()}`;
      },
      providesTags: ["Property"],
    }),

    getPropertyBySlug: builder.query<{ success: boolean; data: Property }, string>({
      query: (slug) => `/properties/slug/${slug}`,
      providesTags: (_result, _error, slug) => [{ type: "Property", id: slug }],
    }),

    getPropertyById: builder.query<{ success: boolean; data: Property }, string>({
      query: (id) => `/properties/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Property", id }],
    }),

    createProperty: builder.mutation<{ success: boolean; data: Property }, Partial<Property>>({
      query: (body) => ({ url: "/properties", method: "POST", body }),
      invalidatesTags: ["Property"],
    }),

    updateProperty: builder.mutation<{ success: boolean; data: Property }, { id: string; data: Partial<Property> }>({
      query: ({ id, data }) => ({ url: `/properties/${id}`, method: "PUT", body: data }),
      invalidatesTags: ["Property"],
    }),

    deleteProperty: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/properties/${id}`, method: "DELETE" }),
      invalidatesTags: ["Property"],
    }),
  }),
});

export const {
  useGetPublicPropertiesQuery,
  useGetPropertyBySlugQuery,
  useGetPropertyByIdQuery,
  useCreatePropertyMutation,
  useUpdatePropertyMutation,
  useDeletePropertyMutation,
} = propertyApi;
