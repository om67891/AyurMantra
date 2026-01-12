import React, { useState, useEffect } from 'react'

const SeasonalTips = () => {
  // Season data based on Indian Ayurvedic calendar
  const seasonsData = {
    shishira: {
      name: 'Shishira (Late Winter)',
      period: 'Mid-Jan to Mid-Mar',
      dominantDosha: 'Kapha',
      description: 'Cold and damp season. Kapha tends to accumulate.',
      foodsToPrefer: [
        'Warm, cooked foods',
        'Spices: ginger, pepper, cinnamon',
        'Whole grains: barley, millet',
        'Light, dry foods'
      ],
      foodsToAvoid: [
        'Cold foods and drinks',
        'Heavy, oily foods',
        'Dairy products',
        'Sweet, sour tastes'
      ],
      lifestyleTips: [
        'Regular exercise to prevent Kapha accumulation',
        'Dry massage (Udvartana) with herbal powders',
        'Wake up before sunrise',
        'Use warming essential oils'
      ],
      color: 'blue'
    },
    vasanta: {
      name: 'Vasanta (Spring)',
      period: 'Mid-Mar to Mid-May',
      dominantDosha: 'Kapha',
      description: 'Warming season. Accumulated Kapha begins to melt.',
      foodsToPrefer: [
        'Light, dry foods',
        'Bitter greens and vegetables',
        'Honey in moderation',
        'Barley, wheat'
      ],
      foodsToAvoid: [
        'Heavy, oily, cold foods',
        'Sour, sweet tastes',
        'Dairy products',
        'Leftover foods'
      ],
      lifestyleTips: [
        'Vigorous exercise to clear Kapha',
        'Dry massage with chickpea flour',
        'Nasal cleansing (Neti)',
        'Spend time in nature'
      ],
      color: 'green'
    },
    grishma: {
      name: 'Grishma (Summer)',
      period: 'Mid-May to Mid-Jul',
      dominantDosha: 'Pitta',
      description: 'Hot and dry season. Pitta tends to increase.',
      foodsToPrefer: [
        'Sweet, cooling foods',
        'Coconut water, melons',
        'Ghee in moderation',
        'Salads, leafy greens'
      ],
      foodsToAvoid: [
        'Spicy, sour, salty foods',
        'Fermented foods',
        'Hot beverages',
        'Alcohol'
      ],
      lifestyleTips: [
        'Moderate exercise in cool hours',
        'Moonlight walks',
        'Cooling aromas: sandalwood, rose',
        'Stay hydrated'
      ],
      color: 'amber'
    },
    varsha: {
      name: 'Varsha (Monsoon)',
      period: 'Mid-Jul to Mid-Sep',
      dominantDosha: 'Vata',
      description: 'Rainy, humid season. Vata tends to aggravate.',
      foodsToPrefer: [
        'Warm, light, oily foods',
        'Ginger, pepper, rock salt',
        'Old grains: rice, wheat',
        'Light soups'
      ],
      foodsToAvoid: [
        'Heavy, difficult-to-digest foods',
        'Raw salads',
        'Cold foods and drinks',
        'Leafy vegetables during rains'
      ],
      lifestyleTips: [
        'Gentle exercise, yoga',
        'Oil massage (Abhyanga)',
        'Keep warm and dry',
        'Meditation for calm'
      ],
      color: 'purple'
    },
    sharad: {
      name: 'Sharad (Autumn)',
      period: 'Mid-Sep to Mid-Nov',
      dominantDosha: 'Pitta',
      description: 'Cooling season. Pitta accumulated in summer may manifest.',
      foodsToPrefer: [
        'Sweet, bitter, astringent tastes',
        'Pomegranate, grapes',
        'Wheat, barley, rice',
        'Cooling herbs'
      ],
      foodsToAvoid: [
        'Hot, spicy, sour foods',
        'Oil, salt in excess',
        'Fermented foods',
        'Daytime sleep'
      ],
      lifestyleTips: [
        'Moderate sun exposure',
        'Moonlight walks',
        'Cooling aromatherapy',
        'Relaxing activities'
      ],
      color: 'orange'
    },
    hemanta: {
      name: 'Hemanta (Early Winter)',
      period: 'Mid-Nov to Mid-Jan',
      dominantDosha: 'Kapha',
      description: 'Cold season. Strong digestive fire.',
      foodsToPrefer: [
        'Sweet, sour, salty tastes',
        'Warm, nourishing foods',
        'Dairy products, nuts',
        'Root vegetables'
      ],
      foodsToAvoid: [
        'Light, dry, cold foods',
        'Bitter, astringent tastes',
        'Excessive fasting',
        'Cold drinks'
      ],
      lifestyleTips: [
        'Moderate exercise',
        'Oil massage with sesame oil',
        'Warm clothing',
        'Adequate sleep'
      ],
      color: 'indigo'
    }
  }

  // Get current month for auto-selection
  const getCurrentMonth = () => {
    const month = new Date().getMonth() + 1 // 1-12
    if (month === 1 || month === 2) return 'shishira'
    if (month === 3 || month === 4) return 'vasanta'
    if (month === 5 || month === 6) return 'grishma'
    if (month === 7 || month === 8) return 'varsha'
    if (month === 9 || month === 10) return 'sharad'
    return 'hemanta' // 11, 12
  }

  const [selectedSeason, setSelectedSeason] = useState(getCurrentMonth())
  const currentSeason = seasonsData[selectedSeason]

  // Mock alerts state (would come from backend in real app)
  const [seasonalAlerts, setSeasonalAlerts] = useState([
    {
      id: 1,
      type: 'recommendation',
      title: 'Seasonal Adjustment Suggested',
      message: 'Current season may affect your dosha balance. Review seasonal tips.',
      active: true
    },
    {
      id: 2,
      type: 'reminder',
      title: 'Diet Customization Available',
      message: 'Consider adjusting your diet based on seasonal changes.',
      active: true
    }
  ])

  // Dismiss an alert
  const dismissAlert = (id) => {
    setSeasonalAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  // Get color classes based on season color
  const getColorClasses = (color) => {
    switch(color) {
      case 'blue': return 'from-blue-50 to-blue-100 border-blue-200'
      case 'green': return 'from-green-50 to-green-100 border-green-200'
      case 'amber': return 'from-amber-50 to-amber-100 border-amber-200'
      case 'purple': return 'from-purple-50 to-purple-100 border-purple-200'
      case 'orange': return 'from-orange-50 to-orange-100 border-orange-200'
      case 'indigo': return 'from-indigo-50 to-indigo-100 border-indigo-200'
      default: return 'from-gray-50 to-gray-100 border-gray-200'
    }
  }

  return (
    <div className="space-y-8">
      {/* Section 1: Current Season Selector */}
      <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Seasonal Recommendations</h2>
            <p className="text-gray-600 mt-1">Ayurvedic guidance based on seasonal changes</p>
          </div>
          
          <div className="mt-4 md:mt-0">
            <div className="flex items-center">
              <label className="mr-3 text-sm font-medium text-gray-700">Select Season:</label>
              <select
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {Object.entries(seasonsData).map(([key, season]) => (
                  <option key={key} value={key}>
                    {season.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              {/* Season will later be auto-detected using date & location */}
              Currently selected manually. Season will be auto-detected using date & location in future updates.
            </div>
          </div>
        </div>

        {/* Current Season Display */}
        <div className={`bg-gradient-to-r ${getColorClasses(currentSeason.color)} rounded-xl p-6 border mb-6`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Current Season</h3>
              <p className="text-gray-600">{currentSeason.period}</p>
            </div>
            <div className="text-right">
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                currentSeason.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                currentSeason.color === 'green' ? 'bg-green-100 text-green-800' :
                currentSeason.color === 'amber' ? 'bg-amber-100 text-amber-800' :
                currentSeason.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                currentSeason.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                'bg-indigo-100 text-indigo-800'
              }`}>
                Dominant Dosha: {currentSeason.dominantDosha}
              </div>
            </div>
          </div>
          
          <p className="text-gray-700 mb-4">{currentSeason.description}</p>
          
          <div className="text-sm text-gray-500 flex items-center">
            <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Based on Ayurvedic seasonal calendar (Ritucharya)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left column - Seasonal Diet Advice */}
        <div className="space-y-8">
          {/* Section 2: Seasonal Diet Advice */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Seasonal Diet Advice</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Foods to Prefer */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
                <div className="flex items-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <span className="text-green-600 text-xl">👍</span>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Foods to Prefer</h4>
                </div>
                
                <ul className="space-y-2">
                  {currentSeason.foodsToPrefer.map((food, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{food}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Foods to Avoid */}
              <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-5 border border-red-200">
                <div className="flex items-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center mr-3">
                    <span className="text-red-600 text-xl">👎</span>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Foods to Avoid</h4>
                </div>
                
                <ul className="space-y-2">
                  {currentSeason.foodsToAvoid.map((food, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="text-gray-700">{food}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Seasonal logic will use geolocation and weather APIs */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-gray-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-gray-700">
                  Seasonal logic will be enhanced with geolocation and weather APIs in future releases for precise local recommendations.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Lifestyle Tips */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Lifestyle Tips for {currentSeason.name}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentSeason.lifestyleTips.map((tip, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex items-start">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-white text-sm">{index + 1}</span>
                    </div>
                    <p className="text-gray-700">{tip}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-gray-700">
                  These are general Ayurvedic lifestyle recommendations. Adapt them to your personal schedule and capacity.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Alerts and Seasonal Insights */}
        <div className="space-y-8">
          {/* Dashboard Alerts Preview */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Seasonal Alerts & Recommendations</h3>
            
            <div className="space-y-4">
              {seasonalAlerts.length > 0 ? (
                seasonalAlerts.map((alert) => (
                  <div key={alert.id} className={`p-4 rounded-lg border ${
                    alert.type === 'recommendation' 
                      ? 'bg-amber-50 border-amber-200' 
                      : 'bg-blue-50 border-blue-200'
                  }`}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          {alert.type === 'recommendation' ? (
                            <svg className="h-5 w-5 text-amber-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          ) : (
                            <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          )}
                          <h4 className="font-medium text-gray-900">{alert.title}</h4>
                        </div>
                        <p className="text-sm text-gray-600 ml-7">{alert.message}</p>
                      </div>
                      <button
                        onClick={() => dismissAlert(alert.id)}
                        className="ml-4 text-gray-400 hover:text-gray-600"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-600">No active seasonal alerts at this time.</p>
                </div>
              )}
            </div>

            {/* Mock alert triggers */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h4 className="font-medium text-gray-900 mb-3">Test Alert System</h4>
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setSeasonalAlerts(prev => [...prev, {
                      id: Date.now(),
                      type: 'recommendation',
                      title: 'Diet Customization Recommended',
                      message: 'Consider adjusting your diet based on current seasonal changes.',
                      active: true
                    }])
                  }}
                  className="px-4 py-2 text-sm bg-amber-100 text-amber-800 rounded-lg font-medium hover:bg-amber-200"
                >
                  Trigger Diet Alert
                </button>
                <button
                  onClick={() => {
                    setSeasonalAlerts(prev => [...prev, {
                      id: Date.now(),
                      type: 'reminder',
                      title: 'Seasonal Adjustment Suggested',
                      message: 'Review lifestyle tips for current season.',
                      active: true
                    }])
                  }}
                  className="px-4 py-2 text-sm bg-blue-100 text-blue-800 rounded-lg font-medium hover:bg-blue-200"
                >
                  Trigger Seasonal Alert
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                These are mock alerts for demonstration. Real alerts will be generated based on season and user data.
              </p>
            </div>
          </div>

          {/* Seasonal Insights */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-md p-6 border border-purple-200">
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mr-3">
                <span className="text-white text-xl">🌿</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Ayurvedic Seasonal Wisdom</h3>
                <p className="text-sm text-gray-600">Ritucharya - Seasonal Regimen</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-lg border border-purple-100">
                <h4 className="font-medium text-gray-900 mb-2">Balance Through Seasons</h4>
                <p className="text-sm text-gray-600">
                  Ayurveda emphasizes adjusting diet and lifestyle according to seasons to maintain dosha balance and prevent imbalances.
                </p>
              </div>
              
              <div className="p-4 bg-white rounded-lg border border-purple-100">
                <h4 className="font-medium text-gray-900 mb-2">Digestive Fire Variation</h4>
                <p className="text-sm text-gray-600">
                  Digestive capacity changes with seasons. Adjust food quantity and quality accordingly for optimal health.
                </p>
              </div>
              
              <div className="p-4 bg-white rounded-lg border border-purple-100">
                <h4 className="font-medium text-gray-900 mb-2">Preventive Approach</h4>
                <p className="text-sm text-gray-600">
                  Following seasonal guidelines helps prevent seasonal disorders and maintain year-round wellness.
                </p>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <div className="text-xs text-gray-500">
                These are general Ayurvedic principles. Individual adjustments may be needed based on personal constitution.
              </div>
            </div>
          </div>

          {/* All Seasons Overview */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">All Seasons Overview</h3>
            <p className="text-gray-600 mb-4">Ayurvedic year divided into 6 seasons (Ritus)</p>
            
            <div className="space-y-3">
              {Object.entries(seasonsData).map(([key, season]) => (
                <div 
                  key={key}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedSeason === key 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedSeason(key)}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-gray-900">{season.name}</div>
                      <div className="text-sm text-gray-600">{season.period}</div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      season.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                      season.color === 'green' ? 'bg-green-100 text-green-800' :
                      season.color === 'amber' ? 'bg-amber-100 text-amber-800' :
                      season.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                      season.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                      'bg-indigo-100 text-indigo-800'
                    }`}>
                      {season.dominantDosha}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SeasonalTips