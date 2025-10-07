import React from 'react'

export default  async function page({params}) {
    const val=await params
  return (
    <div>
        <h2>I am in dual nest</h2>
        <h1>{val.dualnest}</h1>
    </div>
  )
}
