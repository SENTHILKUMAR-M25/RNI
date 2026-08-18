import { apiSlice } from "../api";
import type { Project } from "@/types";

export const projectApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getPublicProjects: builder.query<{
      success: boolean;
      data: Project[];
      meta: { total: number; page: number; limit: number; totalPages: number };
    }, Record<string, string>>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (value) searchParams.set(key, value);
        });
        return `/projects?${searchParams.toString()}`;
      },
      providesTags: ["Project"],
    }),

    getProjectBySlug: builder.query<{ success: boolean; data: Project }, string>({
      query: (slug) => `/projects/slug/${slug}`,
      providesTags: (_result, _error, slug) => [{ type: "Project", id: slug }],
    }),

    createProject: builder.mutation<{ success: boolean; data: Project }, Partial<Project>>({
      query: (body) => ({ url: "/projects", method: "POST", body }),
      invalidatesTags: ["Project"],
    }),

    updateProject: builder.mutation<{ success: boolean; data: Project }, { id: string; data: Partial<Project> }>({
      query: ({ id, data }) => ({ url: `/projects/${id}`, method: "PUT", body: data }),
      invalidatesTags: ["Project"],
    }),

    deleteProject: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({ url: `/projects/${id}`, method: "DELETE" }),
      invalidatesTags: ["Project"],
    }),
  }),
});

export const {
  useGetPublicProjectsQuery,
  useGetProjectBySlugQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = projectApi;
