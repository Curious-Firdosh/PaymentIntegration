import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StripeComponent from '@/modules/stripe/components/StripeComponent';
import { authClient } from '@/lib/authclient';


const Payments = () => {
  return (
    <div className='text-4xl'>
      <Tabs defaultValue="stripe">
        <TabsList>
          <TabsTrigger value="stripe">Stripe🟣</TabsTrigger>
          <TabsTrigger value="polar">Polar🟢</TabsTrigger>
          <TabsTrigger value="razorpay">Razorpay🔵</TabsTrigger>
        </TabsList>
        <TabsContent value="stripe">
                <StripeComponent/>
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
