"use client"
import React, { use, useContext, useEffect, useState } from 'react'
import Header from './_components/Header';
import { useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from '@/context/UserDetailContext';

function Provider({
    children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  // Reference the generated Convex function from its module (`user.CreateNewUser`).
  // Cast to `any` to avoid TypeScript complaining about the generated `api` shape.
  const createUser = useMutation((api as any).user?.CreateNewUser || (api as any).CreateNewUser);
  const [UserDetail, setUserDetail] = useState<any>();
  const { user } = useUser();
  useEffect(() => {
    if (!user) return;
    const save = async () => {
      try {
        const result = await createUser({
          email: user?.primaryEmailAddress?.emailAddress ?? '',
          imageUrl: user?.imageUrl ?? '',
          name: user?.fullName ?? '',
        });
        setUserDetail(result);
      } catch (e) {
        // ignore or log error
        // console.error('createUser failed', e);
      }
    };
    save();
  }, [user, createUser]);
  return (
    <UserDetailContext.Provider value={{ UserDetail, setUserDetail}}>
    <div>
      <Header/>
      {children}</div>
      </UserDetailContext.Provider>
  )
  }

export default Provider

export const useUserDetail=()=>{
  return useContext(UserDetailContext);
}