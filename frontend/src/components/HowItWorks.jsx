import React from 'react'

const steps = [
  {
    title: 'Upload Your Trades',
    description: 'Import your trading history via CSV or connect your broker account',
  },
  {
    title: 'AI Analysis',
    description: 'Our algorithms analyze patterns and identify psychological biases',
  },
  {
    title: 'Improve Performance',
    description: 'Follow personalized recommendations to reduce biases and increase profits',
  },
]

const HowItWorks = () => {
  return (
    <section className="w-[100vw] py-8 bg-gray-50">
      <div className="max-w-screen mx-auto px-28 text-center">
        <h2 className="text-4xl font-bold text-blue-900 mb-6">How TradeTrace Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={index} className=" p-6 rounded-xl text-center">
              <div className="text-5xl font-bold text-white mb-4 bg-blue-600 inline-block p-6 py-4 rounded-full">{index + 1}</div>
              <h3 className="text-xl font-semibold text-blue-800">{step.title}</h3>
              <p className="text-gray-600 mt-2">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks