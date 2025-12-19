import React from 'react'

const features = [
    {
        title: 'Bias Detection',
        desc: 'Automatically identify overtrading, loss aversion, confirmation bias, and 12+ other psychological patterns in your trades.',
        icon: '🤖',
    },
    {
        title: 'Performance Analytics',
        desc: 'Compare your actual performance against bias-free simulations to see the true cost of emotional trading.',
        icon: '📈',
    },
    {
        title: 'Actionable Insights',
        desc: 'Get personalized recommendations and strategies to overcome your specific biases and improve trading discipline.',
        icon: '🎯',
    },
]

const Features = () => {
    return (
        <section className="w-[100vw] py-20 bg-white">
            <div className="max-w-[100vw] mx-auto px-16 text-center">
                <h2 className="text-4xl font-bold text-blue-900 mb-6">Powerful Features for Better Trading
                </h2>
                <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
                    Transform your trading with data-driven insights into your psychological patterns
                </p>
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-blue-50 p-6 rounded-xl shadow-sm hover:shadow-md transition"
                        >
                            <div className="text-4xl mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-blue-800">{feature.title}</h3>
                            <p className="text-gray-600 mt-2">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features