import NavBarbook from '@/components/NavBarBook'
import React from 'react'

export default function Page() {
  return (
    <div>
        <NavBarbook/>
        <h1 className='text-2xl text-center font-bold'>
        NONFICTION Page
        </h1>
        <hr />
        <p className="text-center">
            หน้าแนะนำหนังสือแนว nonFiction
            </p>
    </div>
  )
}