import React from 'react'
import { PricingTable } from '@clerk/clerk-react'

const Plan = () => {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white to-slate-50 z-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-slate-800 text-4xl md:text-5xl font-bold mb-4">
          Choose Your Plan
        </h2>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
          Start for free and scale up as you grow. <br />
          Find the perfect plan for your content creation needs.
        </p>

        {/* Pricing Table */}
        <div className="mt-14 max-sm:mx-4">
          <PricingTable />
        </div>
      </div>
    </section>
  )
}

export default Plan
