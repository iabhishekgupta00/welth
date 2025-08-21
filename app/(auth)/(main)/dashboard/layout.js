import React, { Suspense } from 'react'
import DashboardPage from './page'
import { BarLoader } from 'react-spinners'

const DashboardLayout = () => {
  return (
    <>
      <div className='px-5'>
        <h1 className='text-6xl font-bold text-purple-700 mb-5'> Dashboard</h1>
      </div>
      <Suspense fallback={<BarLoader className='mt-4' width={"100%"} color="#933"/>}>
        <DashboardPage/>
      </Suspense>
    </>
  )
}

export default DashboardLayout
