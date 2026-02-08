import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import React from 'react'
import Payments from '../components/PaymentMethod';

const page = async () => {

    const session = await auth.api.getSession({
        headers :await headers()
      });

    if(!session){
        return <div className='w-full h-screen flex items-center justify-center text-2xl font-bold'>Please Sign In To View This Page</div>
    }

    return (
        <div className='w-full h-screen flex  justify-center mt-10   font-bold'>
            <Payments/>
        </div>
    )
}

export default page
