"use client"
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useUser } from '@clerk/nextjs'

export default function InsertUserCommandButton() {
  const { user } = useUser();
  const [copied, setCopied] = useState(false);

  const email = user?.primaryEmailAddress?.emailAddress ?? user?.emailAddresses?.[0]?.emailAddress ?? '';
  const name = user?.fullName ?? '';

  const buildCommand = () => {
    // Example CLI-style command that a backend or script might accept
    return `add-user --email "${email}" --name "${name}"`;
  }

  const onClick = async () => {
    const cmd = buildCommand();
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // fallback: select and prompt
      console.error('copy failed', e);
    }
  }

  return (
    <div className="flex items-center">
      <Button onClick={onClick} aria-label="Copy user command">
        {copied ? 'Copied' : 'Copy User Cmd'}
      </Button>
    </div>
  )
}
