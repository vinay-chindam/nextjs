import React from 'react'

async function page({params}) {
    const commentNumber=await params
  return (
    <div>
        <h2>commetn number is {commentNumber.comment}</h2>
    </div>
  )
}

export default page