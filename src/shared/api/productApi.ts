import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../entities/product";
import { ENDPOINTS } from "./consts";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000" }),
  endpoints: (builder) => ({
    getProducts: builder.query<
      Product[],
      {
        category?: string;
        _sort?: string;
        _order?: "asc" | "desc";
        _page?: number;
        _limit?: number;
      }
    >({
      query: (params) => ({
        url: ENDPOINTS.PRODUCTS,
        params,
      }),
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;
