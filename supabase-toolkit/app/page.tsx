'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    // Verificar si el usuario está logueado
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        router.push('/dashboard') // Usuario logueado → ir al dashboard
      } else {
        router.push('/login') // Usuario no logueado → ir al login
      }
    })
  }, [router])

  return null // No renderiza nada, solo redirige
}
