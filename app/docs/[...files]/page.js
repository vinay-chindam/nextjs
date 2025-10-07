import React from 'react'

async function File({ params }) {
    const resolvedParams = await params;
    const val = resolvedParams.files?.join('/') || 'no file specified';
    return (
        <div>
            <h2>In path</h2>
            <h1>{val}</h1>


        </div>
    )
}

export default File