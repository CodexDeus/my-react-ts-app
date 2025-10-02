// src/features/users/usersApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com' }),
  endpoints: (builder) => ({

    //Signup mutation
    addUser: builder.mutation({
      query: (user) => ({
        url: '/users',
        method: 'POST',
        body: user,     
      }),
      // Caching: tag for users
      invalidatesTags: ['Users'],
    }),
    //Signin mutation
    signIn: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
   //Get all users query
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['Users'],
    }),
  }),
  tagTypes: ['Users'],
});

export const { useAddUserMutation, useSignInMutation, useGetUsersQuery } = usersApi;