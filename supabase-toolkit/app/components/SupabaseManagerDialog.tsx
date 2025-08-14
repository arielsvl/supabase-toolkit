'use client'

import { createClient } from '@supabase/supabase-js'
import { useMemo, useState, useEffect } from 'react'

interface SupabaseManagerDialogProps {
  projectRef: string
  open: boolean
  onOpenChange: (open: boolean) => void
  isMobile?: boolean
}

export default function SupabaseManagerDialog({ 
  projectRef, 
  open, 
  onOpenChange, 
  isMobile 
}: SupabaseManagerDialogProps) {
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  // Note: This is a basic implementation. For production use, you should:
  // 1. Create an API route that safely handles the management API key
  // 2. Never expose the management API key on the client side
  const managementApiUrl = `https://api.supabase.com/v1/projects`

  const fetchProjects = async () => {
    setLoading(true)
    try {
      // This should be moved to a server-side API route in production
      const response = await fetch('/api/supabase-management/projects')
      if (response.ok) {
        const data = await response.json()
        setProjects(data)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (open) {
      fetchProjects()
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`bg-white rounded-lg p-6 max-w-2xl w-full mx-4 ${isMobile ? 'max-h-screen overflow-y-auto' : 'max-h-[80vh] overflow-y-auto'}`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Supabase Project Manager</h2>
          <button
            onClick={() => onOpenChange(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> This is a basic implementation. The actual Supabase Management API 
              should be called from a secure server-side API route, not directly from the client.
            </p>
          </div>
          
          {projectRef && (
            <div className="p-4 bg-gray-50 border rounded">
              <h3 className="font-medium">Current Project</h3>
              <p className="text-sm text-gray-600">Project Ref: {projectRef}</p>
            </div>
          )}
          
          <div>
            <h3 className="font-medium mb-2">Projects</h3>
            {loading ? (
              <p>Loading projects...</p>
            ) : projects.length > 0 ? (
              <div className="space-y-2">
                {projects.map((project) => (
                  <div key={project.id} className="p-3 border rounded hover:bg-gray-50">
                    <div className="font-medium">{project.name}</div>
                    <div className="text-sm text-gray-600">{project.id}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No projects found. Make sure to implement the API route.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}