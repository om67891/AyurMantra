import React from 'react'
import SeasonalTips from '../components/dashboard/SeasonalTips'

const SeasonalTipsPage = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Seasonal Recommendations</h1>
        <p className="text-gray-600 mt-2">Ayurvedic guidance based on seasonal changes (Ritucharya)</p>
      </div>
      <SeasonalTips />
    </div>
  )
}

export default SeasonalTipsPage