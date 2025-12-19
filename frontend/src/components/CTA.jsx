import React from 'react'
import { Link } from 'react-router-dom';    

function CTA() {
    return (
        <div className='w-[100vw] bg-blue-600 text-white py-16 px-16 flex flex-col items-center justify-center space-y-6'>
            <h2 className="text-4xl font-bold text-white mb-6 text-center" >Ready to Master Your Trading Psychology?</h2>
            <p className='text-lg text-gray-200 w-[40vw] text-center'>Join thousands of traders who have improved their performance with TradeTrace</p>

            <Link to={'/signup'} className='mt-6'>
                <button className='bg-white px-5 py-3 text-black rounded-xl'>Start Free Trial</button>
            </Link>
        </div>
    )
}

export default CTA
