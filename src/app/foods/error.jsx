"use client"

const error = () => {
    return (
        <div className='text-center mt-10'>
            <h2 className='text-2xl font-bold'>Error</h2>
            <p className='text-lg'>An error occurred while fetching the food details.</p>
        </div>
    );
};

export default error;