import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "@store/index";
import { api } from "@services/api";
import axiosErrorHandler from "@util/axiosErrorHandler";
import { mapProduct, type TApiProduct } from "@customTypes/product";

const actGetAllProducts = createAsyncThunk(
  "shop/actGetAllProducts",
  async (_, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const response = await api.get<{ products: TApiProduct[] }>("/products", {
        params: { limit: 0 },
      });
      return response.data.products.map(mapProduct);
    } catch (error) {
      return rejectWithValue(axiosErrorHandler(error));
    }
  },
  {
    condition: (_, { getState }) => {
      const { loading } = (getState() as RootState).shop;
      return loading !== "pending" && loading !== "succeeded";
    },
  },
);

export default actGetAllProducts;