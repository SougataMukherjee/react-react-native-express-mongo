import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ResourceData } from "../types/ResourceDetails";

interface ResourcesState {
  currentResource: ResourceData | null;
  loading: boolean;
  error: string | null;
}

const initialState: ResourcesState = {
  currentResource: null,
  loading: false,
  error: null,
};

const resourcesSlice = createSlice({
  name: "resources",
  initialState,
  reducers: {
    setCurrentResource: (state, action: PayloadAction<ResourceData | null>) => {
      state.currentResource = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
  },
});

export const { setCurrentResource, setLoading, setError } =
  resourcesSlice.actions;

export default resourcesSlice.reducer;
