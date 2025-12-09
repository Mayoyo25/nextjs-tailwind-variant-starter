// Our new button
import { Button } from '@/components/ui/Button'

export default function HomePage() {
  return (
    <main className='min-h-screen p-8'>
      <div className='max-w-4xl mx-auto'>
        <h1 className='text-4xl font-bold mb-4'>
          Welcome to Clean Component Patterns
        </h1>
        <p className='text-lg text-gray-600 mb-8'>
          Build better React components with the Variant Map Pattern
        </p>

        {/* Navigation links */}
        <div className='mt-12 flex gap-4'>
          <Button variant='secondary' size='md'>
            <a href='/dashboard'>Go to Dashboard</a>
          </Button>
          <Button variant='secondary' size='md'>
            <a href='/settings'>Go to Settings</a>
          </Button>
        </div>
      </div>
    </main>
  )
}
