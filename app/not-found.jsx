import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const NotFound = () => {
  return (
    <div>
      Not Found Page

      <Link href="/" >
      <Button>Return Home</Button>
      </Link>
    </div>
  )
}

export default NotFound
