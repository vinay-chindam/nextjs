import React from 'react'

export default async function page({params}) {
    const val=await params
  return (
    <div>
        <h1>I am in nest 1</h1>
        
        {val.nest1}</div>
  )
}
