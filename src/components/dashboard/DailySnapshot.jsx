import React from 'react'

const DailySnapshot = () => {
  const dailyData = {
    calories: {
      consumed: 1850,
      target: 2200,
      percentage: 84
    },
    meals: [
      { id: 1, name: 'Breakfast', items: ['Oats', 'Almonds', 'Banana'], doshaImpact: '↓ Pitta' },
      { id: 2, name: 'Lunch', items: ['Rice', 'Dal', 'Ghee'], doshaImpact: '↑ Kapha' },
      { id: 3, name: 'Snack', items: ['Yogurt', 'Dates'], doshaImpact: '↑ Kapha' }
    ],
    water: {
      consumed: 2.5,
      target: 3,
      unit: 'L'
    },
    doshaImpact: {
      vata: 'balanced',
      pitta: 'decreasing',
      kapha: 'increasing'
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
      <div className="space-y-6">
        {/* Calories */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-gray-900">Calories Today</h4>
            <span className="text-sm text-gray-500">{dailyData.calories.consumed} / {dailyData.calories.target} kcal</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-green-600"
              style={{ width: `${dailyData.calories.percentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Consumed</span>
            <span>{dailyData.calories.percentage}% of target</span>
          </div>
        </div>

        {/* Meals */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Foods Logged Today</h4>
          <div className="space-y-3">
            {dailyData.meals.map((meal) => (
              <div key={meal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{meal.name}</div>
                  <div className="text-sm text-gray-600">{meal.items.join(', ')}</div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  meal.doshaImpact.includes('↑') ? 'bg-green-100 text-green-800' : 
                  meal.doshaImpact.includes('↓') ? 'bg-blue-100 text-blue-800' : 
                  'bg-gray-100 text-gray-800'
                }`}>
                  {meal.doshaImpact}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Water */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-gray-900">Water Intake</h4>
            <span className="text-sm text-gray-500">{dailyData.water.consumed} / {dailyData.water.target} {dailyData.water.unit}</span>
          </div>
          <div className="flex space-x-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`flex-1 h-3 rounded ${
                i < Math.floor((dailyData.water.consumed / dailyData.water.target) * 6)
                  ? 'bg-blue-500'
                  : 'bg-gray-200'
              }`}></div>
            ))}
          </div>
        </div>

        {/* Dosha Impact */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Dosha Impact Summary</h4>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div className="text-sm text-gray-600">Vata</div>
              <div className={`text-lg font-semibold ${dailyData.doshaImpact.vata === 'balanced' ? 'text-blue-600' : dailyData.doshaImpact.vata === 'increasing' ? 'text-red-600' : 'text-green-600'}`}>
                ●
              </div>
              <div className="text-xs text-gray-500">Balanced</div>
            </div>
            <div className="text-center p-3 bg-amber-50 rounded-lg border border-amber-100">
              <div className="text-sm text-gray-600">Pitta</div>
              <div className={`text-lg font-semibold ${dailyData.doshaImpact.pitta === 'balanced' ? 'text-amber-600' : dailyData.doshaImpact.pitta === 'increasing' ? 'text-red-600' : 'text-green-600'}`}>
                ↓
              </div>
              <div className="text-xs text-gray-500">Decreasing</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-100">
              <div className="text-sm text-gray-600">Kapha</div>
              <div className={`text-lg font-semibold ${dailyData.doshaImpact.kapha === 'balanced' ? 'text-green-600' : dailyData.doshaImpact.kapha === 'increasing' ? 'text-red-600' : 'text-green-600'}`}>
                ↑
              </div>
              <div className="text-xs text-gray-500">Increasing</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailySnapshot