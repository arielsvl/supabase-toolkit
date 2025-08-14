'use client'

import { supabase } from '@/lib/supabaseClient'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) router.push('/dashboard')
    })
  }, [router])

  return (
    <div className="flex justify-center items-center min-h-screen text-white">
      <Auth
        supabaseClient={supabase}
        appearance={{
          theme: ThemeSupa,
          className: {
            container: 'text-white',
            label: 'text-white',
            anchor: 'text-white',
            message: 'text-white',
          },
          variables: {
            default: {
              colors: {
                inputText: 'white',
                inputLabelText: 'white',
                messageText: 'white',
                anchorText: 'white',
              },
            },
          },
        }}
        providers={[]}
      />
    </div>
  )
}
