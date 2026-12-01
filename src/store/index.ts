import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import categories from "./categories/categoriesSlice"
import products  from './products/productsSlice'
import cart from './cart/cartSlice'
import wishlist from './wishlist/wishlistSlice'
import auth from './auth/authSlice'
import orders from './orders/ordersSlice'
import shop from './shop/shopSlice'

const storage = {
  getItem: (key: string) =>
    Promise.resolve(localStorage.getItem(key)),

  setItem: (key: string, value: string) => {
    localStorage.setItem(key, value);
    return Promise.resolve(value);
  },

  removeItem: (key: string) => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
};

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['cart', 'auth'],
}

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['accessToken', 'user'],
}

const cartPersistConfig = {
  key: 'cart',
  storage,
  whitelist: ['items', 'ownerId', 'savedCarts'],
}


const rootReducer = combineReducers({
  categories,
  products,
  cart: persistReducer(cartPersistConfig, cart),
  wishlist: wishlist,
  auth: persistReducer(authPersistConfig, auth),
  orders: orders,
  shop,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PURGE',
          'persist/FLUSH',
          'persist/REGISTER',
        ],
      },
    }),
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

const persistor = persistStore(store)

export  {store, persistor};