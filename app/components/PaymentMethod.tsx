import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StripeComponent from '@/modules/stripe/components/StripeComponent';
import { requireAuth } from '@/lib/auth-utils';
import { getCurentDbUser } from '@/modules/auth/actions';


const Payments = async () => {

 await requireAuth(); //* */ first who ever want to Access the Page .. who have to be Login
 const user =  await getCurentDbUser();

 



  return (
    <div className='text-4xl'>
      <Tabs defaultValue="stripe">
        <TabsList>
          <TabsTrigger value="stripe">Stripe🟣</TabsTrigger>
          <TabsTrigger value="polar">Polar🟢</TabsTrigger>
          <TabsTrigger value="razorpay">Razorpay🔵</TabsTrigger>
        </TabsList>
        <TabsContent value="stripe">
                <StripeComponent plan = {user?.plan}/>
        </TabsContent>
        <TabsContent value="polar">
            <h1>Polar Payment</h1>
    
        </TabsContent>
        <TabsContent value="razorpay">
            <h1>Razorpay Payment</h1>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Payments
