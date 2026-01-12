import React, { useState, useEffect } from 'react'
import FoodLogger from '../components/dashboard/FoodLogger'

const FoodDatabase = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFood, setSelectedFood] = useState(null)
  const [quantity, setQuantity] = useState(100)
  const [todayLog, setTodayLog] = useState(() => {
    // Load from localStorage
    const saved = localStorage.getItem('foodLogToday')
    return saved ? JSON.parse(saved) : []
  })

  // Hardcoded food database with Indian aliases
  // This structure will later be replaced by full hardcoded IFCT-2017 data
  const foodItems = [
    {
      id: 1,
      canonicalName: "Apple",
      aliases: ["apple", "seb", "safar chand", "apel", "appalam"],
      caloriesPer100g: 52,
      category: "Fruits",
      doshaImpact: {
        vata: "Balancing",
        pitta: "Cooling",
        kapha: "Moderate"
      }
    },
    {
      id: 2,
      canonicalName: "Banana",
      aliases: ["banana", "kela", "vazhaipazham", "arati pandu", "banana pazham"],
      caloriesPer100g: 89,
      category: "Fruits",
      doshaImpact: {
        vata: "Balancing",
        pitta: "Moderate",
        kapha: "Increasing"
      }
    },
    {
      id: 3,
      canonicalName: "Bottle Gourd",
      aliases: ["bottle gourd", "lauki", "dudhi", "sorakaya", "surai", "churakai"],
      caloriesPer100g: 17,
      category: "Vegetables",
      doshaImpact: {
        vata: "Balancing",
        pitta: "Cooling",
        kapha: "Light"
      }
    },
    {
      id: 4,
      canonicalName: "Rice (White)",
      aliases: ["rice", "chawal", "anna", "bhat", "arisi", "akki", "biyam"],
      caloriesPer100g: 130,
      category: "Grains",
      doshaImpact: {
        vata: "Nourishing",
        pitta: "Cooling",
        kapha: "Increasing"
      }
    },
    {
      id: 5,
      canonicalName: "Milk",
      aliases: ["milk", "doodh", "paal", "palu", "haalu"],
      caloriesPer100g: 42,
      category: "Dairy",
      doshaImpact: {
        vata: "Nourishing",
        pitta: "Cooling",
        kapha: "Increasing"
      }
    },
    {
      id: 6,
      canonicalName: "Ghee",
      aliases: ["ghee", "clarified butter", "neyyi", "tup", "ghrita"],
      caloriesPer100g: 900,
      category: "Fats",
      doshaImpact: {
        vata: "Balancing",
        pitta: "Moderate",
        kapha: "Moderate"
      }
    },
    {
      id: 7,
      canonicalName: "Lentils (Dal)",
      aliases: ["lentils", "dal", "pappu", "paruppu", "amti"],
      caloriesPer100g: 116,
      category: "Pulses",
      doshaImpact: {
        vata: "Balancing",
        pitta: "Heating",
        kapha: "Light"
      }
    }
  ]

  // Filter foods based on search query (case-insensitive, matches aliases)
  const filteredFoods = searchQuery
    ? foodItems.filter(food => 
        food.canonicalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        food.aliases.some(alias => 
          alias.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : foodItems

  // Calculate calories for selected food
  const calculatedCalories = selectedFood
    ? (selectedFood.caloriesPer100g * quantity) / 100
    : 0

  // Add food to today's log
  const handleAddToLog = () => {
    if (!selectedFood) return

    const newLogEntry = {
      id: Date.now(),
      foodId: selectedFood.id,
      foodName: selectedFood.canonicalName,
      quantity: quantity,
      calories: calculatedCalories,
      timestamp: new Date().toISOString(),
      category: selectedFood.category
    }

    const updatedLog = [...todayLog, newLogEntry]
    setTodayLog(updatedLog)
    localStorage.setItem('foodLogToday', JSON.stringify(updatedLog))
    
    // Reset form
    setSelectedFood(null)
    setQuantity(100)
    setSearchQuery('')
  }

  // Remove food from log
  const handleRemoveFromLog = (id) => {
    const updatedLog = todayLog.filter(item => item.id !== id)
    setTodayLog(updatedLog)
    localStorage.setItem('foodLogToday', JSON.stringify(updatedLog))
  }

  // Calculate total calories for today
  const totalCaloriesToday = todayLog.reduce((sum, item) => sum + item.calories, 0)

  // Clear today's log (for testing/reset)
  const handleClearLog = () => {
    if (window.confirm("Clear all food entries for today?")) {
      setTodayLog([])
      localStorage.removeItem('foodLogToday')
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Food Database & Logging</h1>
        <p className="text-gray-600 mt-2">Track your meals and their Ayurvedic properties</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - Food search and details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Section 1: Meal Scan (Coming Soon) */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl shadow-md p-6 border border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Advanced Food Scanning</h2>
                <p className="text-gray-600 mt-1">Camera-based meal detection</p>
              </div>
              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                Advanced Feature
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mr-4">
                  <span className="text-2xl text-white">📸</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Scan Meal</h3>
                  <p className="text-sm text-gray-600">Use camera to identify food automatically</p>
                </div>
              </div>
              <button
                disabled
                className="px-6 py-3 bg-gray-200 text-gray-500 rounded-lg font-medium cursor-not-allowed"
              >
                Coming Soon
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              {/* Camera-based food recognition will plug into this flow */}
              Camera-based food recognition will be integrated in Phase E for automatic food logging.
            </p>
          </div>

          {/* Section 2: Manual Food Search */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Search Food Items</h2>
            
            <div className="mb-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search food by any Indian name (e.g., Apple, Seb, Safar chand)"
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute left-4 top-3.5 text-gray-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Search works with English and regional Indian names. {filteredFoods.length} foods available.
              </p>
            </div>

            {/* Food Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFoods.map((food) => (
                <div
                  key={food.id}
                  className={`p-4 border rounded-xl cursor-pointer transition-all ${
                    selectedFood?.id === food.id
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedFood(food)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{food.canonicalName}</h3>
                      <p className="text-sm text-gray-600">{food.category}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-gray-900">{food.caloriesPer100g}</div>
                      <div className="text-xs text-gray-500">cal/100g</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mb-3">
                    Also known as: {food.aliases.slice(0, 3).join(', ')}
                  </div>
                  <div className="flex space-x-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      food.doshaImpact.vata === 'Balancing' ? 'bg-blue-100 text-blue-800' :
                      food.doshaImpact.vata === 'Nourishing' ? 'bg-blue-200 text-blue-900' :
                      'bg-blue-50 text-blue-700'
                    }`}>
                      Vata: {food.doshaImpact.vata}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      food.doshaImpact.pitta === 'Cooling' ? 'bg-amber-100 text-amber-800' :
                      food.doshaImpact.pitta === 'Moderate' ? 'bg-amber-200 text-amber-900' :
                      'bg-amber-50 text-amber-700'
                    }`}>
                      Pitta: {food.doshaImpact.pitta}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Food Details and Logging */}
          {selectedFood && (
            <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Add to Food Log</h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-900">{selectedFood.canonicalName}</h3>
                    <p className="text-sm text-gray-600">{selectedFood.caloriesPer100g} calories per 100g</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">{selectedFood.caloriesPer100g}</div>
                    <div className="text-xs text-gray-500">Base calories</div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Quantity (grams)
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="range"
                      min="10"
                      max="500"
                      step="10"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="w-24">
                      <input
                        type="number"
                        min="10"
                        max="500"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.min(500, Math.max(10, parseInt(e.target.value) || 100)))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-center"
                      />
                      <div className="text-xs text-gray-500 text-center mt-1">grams</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-600">Calories for {quantity}g</div>
                      <div className="text-2xl font-bold text-gray-900">{calculatedCalories.toFixed(1)}</div>
                      <div className="text-sm text-gray-500">
                        Calculation: ({selectedFood.caloriesPer100g} × {quantity}) ÷ 100
                      </div>
                    </div>
                    <div className="text-right">
                      <button
                        onClick={handleAddToLog}
                        className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center"
                      >
                        <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Add to Today's Log
                      </button>
                      <p className="text-xs text-gray-500 mt-2">
                        {/* Dosha impact calculation will be added here */}
                        Dosha impact analysis will be added in Phase F
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right column - Food logger component */}
        <div>
          <FoodLogger 
            todayLog={todayLog}
            totalCalories={totalCaloriesToday}
            onRemoveItem={handleRemoveFromLog}
            onClearLog={handleClearLog}
          />
        </div>
      </div>

      {/* Information footer */}
      <div className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200">
        <div className="flex items-start">
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center mr-4">
            <span className="text-xl">💡</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">About This Food Database</h3>
            <p className="text-gray-600 mb-3">
              This system supports Indian food name variations and calculates nutritional values.
              {/* IFCT-2017 full dataset will replace mock data */}
              The current food database contains sample items. The full IFCT-2017 dataset with thousands of Indian foods will be integrated in Phase E.
            </p>
            <div className="text-sm text-gray-500">
              <p className="mb-1">• Calorie calculations use simple multiplication formula</p>
              <p className="mb-1">• Indian regional names are supported in search</p>
              <p>• Daily totals help track nutritional intake</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodDatabase