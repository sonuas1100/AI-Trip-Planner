"use client"
import { Button } from '@/components/ui/button'
import {SignInButton, useUser } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import InsertUserCommandButton from '@/components/ui/insert-user-command'

const menuOptions=[
  {
    name: 'Home',
    path: '/home'
  },
  {
    name: 'Pricing',
    path: '/pricing'
  },
  {
    name: 'Contact us',
    path: '/contact-us'
  }
]

function Header() {
  
  const { user } = useUser();
  return (
    <div className='flex justify-between items-center p-4'>
      {/* Logo   */}
      <div className='flex gap-2 items-center'>
      <Image src={'/logo.svg'} alt='logo' width={30} height={30}/>
      <h2 className='font-bold text-2xl'>AI Trip Planner</h2>
      </div>
      {/* Menu Options  */}
      <div className='flex gap-8 items-center'>
        {menuOptions.map((menu, index) => (
          <Link key={menu.path} href={menu.path}>
          <h2 className="text-lg hover:scale-105 transition-all hover:text-primary"></h2>
          </Link>
        ))}
        </div>
      {/* Get Started Button   */}
      <div className="flex items-center gap-4">
        <InsertUserCommandButton />
        {!user ? (
          <SignInButton mode='modal'>
            <Button>Get Started</Button>
          </SignInButton>
        ) : (
          <Link href={'/create-trip'}>
            <Button>Create New Trip</Button>
          </Link>
        )}
      </div>
    </div>
  )
}


export default Header