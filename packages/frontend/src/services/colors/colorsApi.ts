import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Color, UserColorPayload } from "@demoapp/common";

export const colorsApi = createApi({
  reducerPath: "colorsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3001/" }),
  endpoints: (builder) => ({
    getColors: builder.query<Color[], void>({ query: () => "colors" }),
    getUserColors: builder.query<UserColorPayload, number>({
      query: (id) => `user-colors/${id}`,
    }),
    saveUserColors: builder.mutation<UserColorPayload, UserColorPayload>({
      query: (payload) => ({
        url: `user-colors/${payload.id}`,
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const { useGetColorsQuery, useGetUserColorsQuery, useSaveUserColorsMutation } = colorsApi;
