import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import actGetAllProducts from "./act/actGetAllProducts";
import type { TProduct } from "@customTypes/product";
import type { TLoading } from "@customTypes/shared";
import { isString } from "@customTypes/guards";
import { type TSortOption } from "./shopConstants";

interface IFilters {
  search: string;
  brands: string[];
  categories: string[];
  sort: TSortOption;
  page: number;
}

interface IShopState {
  records: TProduct[];
  loading: TLoading;
  error: string | null;
  filters: IFilters;
}

const getInitialFilters = (): IFilters => ({
  search: "",
  brands: [],
  categories: [],
  sort: "default",
  page: 1,
});

const initialState: IShopState = {
  records: [],
  loading: "idle",
  error: null,
  filters: getInitialFilters(),
};


const toggleInList = (list: string[], value: string) => {
  const index = list.indexOf(value);
  if (index === -1) {
    list.push(value);
  } else {
    list.splice(index, 1);
  }
};

const shopSlice = createSlice({
  name: "shop",
  initialState,
  reducers: {
  setSearch: (state, action: PayloadAction<string>) => {
    state.filters.search = action.payload;
    state.filters.page = 1;
  },
  toggleBrand: (state, action: PayloadAction<string>) => {
    toggleInList(state.filters.brands, action.payload);
    state.filters.page = 1;
  },
  toggleCategory: (state, action: PayloadAction<string>) => {
    toggleInList(state.filters.categories, action.payload);
    state.filters.page = 1;
  },
  setSort: (state, action: PayloadAction<TSortOption>) => {
    state.filters.sort = action.payload;
    state.filters.page = 1;
  },
  setPage: (state, action: PayloadAction<number>) => {
    state.filters.page = action.payload;
  },
  resetFilters: (state) => {
    state.filters = getInitialFilters();
  },
},
  extraReducers: (builder) => {
    builder.addCase(actGetAllProducts.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetAllProducts.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.records = action.payload;
    });
    builder.addCase(actGetAllProducts.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
  },
});

export const {
  setSearch,
  toggleBrand,
  toggleCategory,
  setSort,
  setPage,
  resetFilters,
} = shopSlice.actions;
export { actGetAllProducts };
export default shopSlice.reducer;