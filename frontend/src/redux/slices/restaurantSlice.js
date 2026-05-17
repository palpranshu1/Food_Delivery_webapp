import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Fetch all restaurants
export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetchAll',
  async (keyword = '', { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`http://localhost:5001/api/restaurants?keyword=${keyword}`);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      );
    }
  }
);

// Fetch foods by restaurant
export const fetchRestaurantFoods = createAsyncThunk(
  'restaurants/fetchFoods',
  async (restaurantId, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`http://localhost:5001/api/foods/restaurant/${restaurantId}`);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      );
    }
  }
);

const initialState = {
  restaurants: [],
  restaurantFoods: [],
  loading: false,
  error: null,
};

const restaurantSlice = createSlice({
  name: 'restaurant',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Restaurants
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.restaurants = action.payload;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Foods
      .addCase(fetchRestaurantFoods.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurantFoods.fulfilled, (state, action) => {
        state.loading = false;
        state.restaurantFoods = action.payload;
      })
      .addCase(fetchRestaurantFoods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default restaurantSlice.reducer;
