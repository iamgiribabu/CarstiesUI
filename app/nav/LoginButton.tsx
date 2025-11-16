'use client'

import { Button } from 'flowbite-react'
import React from 'react'
import {signIn} from 'next-auth/react';

export default function LoginButton() {
  // Temporarily add this to LoginButton.tsx to debug
  const handleLogin = async () => {
    console.log('Attempting to sign in...');
    
    try {
      const result = await signIn('id-server', {callbackUrl: '/'}, {prompt: 'login'})
      console.log('Sign in result:', result);
    } catch (error) {
      console.error('Sign in error:', error);
    }
  };

  return (
    <Button outline onClick={() => 
      handleLogin()
    }>
        Login
    </Button>
  )
}
