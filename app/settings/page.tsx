'use client'
import { Button } from '@/components/ui/Button'

export default function SettingsPage() {
  return (
    <div className='p-8'>
      <div className='flex justify-between items-center mb-6'>
        {/* Our Back Button (using the New Button impementation) */}
        <Button
          variant='secondary'
          size='sm'
          onClick={() => window.history.back()}
        >
          Back
        </Button>

        <h1 className='text-2xl font-bold'>Settings</h1>

        {/* Action Button (similar implimentation) */}
        <Button variant='secondary' size='sm'>
          <a href='/'>Go to Home</a>
        </Button>
      </div>
      {/* --- End of New Header Row --- */}

      {/* Every button looks consistent - no more typos! */}
      <div className='pt-4'>
        <Button variant='primary' size='lg'>
          Save Settings
        </Button>
      </div>
    </div>
  )
}
