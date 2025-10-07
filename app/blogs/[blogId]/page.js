

import React from 'react'

export default  async  function page({  params}) {

    const resolveparams=await params
    
   console.log( resolveparams);
  return (
    <div>
        
        <p>hello</p>
        <p>{ resolveparams.blogId}</p>
        </div>
  )
}
