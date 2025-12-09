'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'

export default function DashboardPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = () => {
    setIsSubmitting(true)
    // Your submit logic here
    setTimeout(() => setIsSubmitting(false), 2000)
  }

  const handleDelete = () => {
    if (confirm('Are you sure?')) {
      // Your delete logic here
    }
  }

  return (
    <div className='p-8 space-y-4'>
      {/* using our New Button */}
      <div className='flex justify-between items-center mb-6'>
        <Button
          variant='secondary'
          size='sm'
          onClick={() => window.history.back()}
        >
          Back
        </Button>

        <h1 className='text-2xl font-bold'>Dashboard</h1>

        <Button variant='primary' size='sm'>
          <a href='/settings'>Go to Settings</a>
        </Button>
      </div>

      {/* 2. Main Content Buttons Fix 🛠️ */}

      <div className='flex items-center gap-4 pt-4'>
        {/* Submit Form (Looks clean!) */}
        <Button
          variant='primary'
          size='lg'
          onClick={handleSubmit}
          isLoading={isSubmitting}
        >
          Submit Form
        </Button>

        <Button variant='danger' size='md' onClick={handleDelete}>
          Delete Account
        </Button>

        <Button variant='secondary' size='sm'>
          Cancel
        </Button>

        {/* Disabled button */}
        <Button variant='primary' disabled>
          Save Changes
        </Button>
      </div>

      {/* Custom classes still work! */}
      <Button variant='primary' className='w-full'>
        Full Width Button
      </Button>
    </div>
  )
}
