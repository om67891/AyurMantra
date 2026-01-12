import React, { useState } from 'react'

const DietChart = () => {
  // Diet modes: auto, custom, doctor
  const [dietMode, setDietMode] = useState('auto')
  
  // Mock diet data - structured by time slots
  const [dietPlan, setDietPlan] = useState({
    morning: [
      { id: 1, name: 'Warm Water with Lemon', quantity: 200, unit: 'ml', calories: 5, category: 'Beverage', time: '6:00 AM' },
      { id: 2, name: 'Oats Porridge', quantity: 150, unit: 'g', calories: 130, category: 'Breakfast', time: '8:00 AM' },
      { id: 3, name: 'Almonds (Soaked)', quantity: 10, unit: 'pieces', calories: 70, category: 'Snack', time: '10:00 AM' }
    ],
    afternoon: [
      { id: 4, name: 'Chapati (2 pieces)', quantity: 2, unit: 'pieces', calories: 140, category: 'Lunch', time: '1:00 PM' },
      { id: 5, name: 'Mixed Vegetable Sabzi', quantity: 200, unit: 'g', calories: 120, category: 'Lunch', time: '1:00 PM' },
      { id: 6, name: 'Dal', quantity: 150, unit: 'g', calories: 100, category: 'Lunch', time: '1:00 PM' },
      { id: 7, name: 'Curd', quantity: 100, unit: 'g', calories: 60, category: 'Lunch', time: '1:00 PM' }
    ],
    evening: [
      { id: 8, name: 'Fruit Salad', quantity: 150, unit: 'g', calories: 80, category: 'Snack', time: '5:00 PM' },
      { id: 9, name: 'Herbal Tea', quantity: 200, unit: 'ml', calories: 2, category: 'Beverage', time: '5:30 PM' },
      { id: 10, name: 'Vegetable Khichdi', quantity: 200, unit: 'g', calories: 180, category: 'Dinner', time: '8:00 PM' },
      { id: 11, name: 'Milk (Warm)', quantity: 150, unit: 'ml', calories: 90, category: 'Dinner', time: '9:30 PM' }
    ]
  })

  // Available foods for customization (from food database)
  const [availableFoods] = useState([
    { id: 101, name: 'Apple', caloriesPer100g: 52, category: 'Fruit' },
    { id: 102, name: 'Banana', caloriesPer100g: 89, category: 'Fruit' },
    { id: 103, name: 'Rice', caloriesPer100g: 130, category: 'Grain' },
    { id: 104, name: 'Dal', caloriesPer100g: 116, category: 'Pulse' },
    { id: 105, name: 'Chapati', caloriesPer100g: 70, category: 'Grain' },
    { id: 106, name: 'Milk', caloriesPer100g: 42, category: 'Dairy' },
    { id: 107, name: 'Nuts Mix', caloriesPer100g: 607, category: 'Snack' }
  ])

  // Calculate total calories from diet plan
  const calculateTotalCalories = () => {
    const allItems = [...dietPlan.morning, ...dietPlan.afternoon, ...dietPlan.evening]
    return allItems.reduce((total, item) => total + item.calories, 0)
  }

  const totalCalories = calculateTotalCalories()
  const dailyTarget = 2200
  const calorieStatus = totalCalories < dailyTarget - 200 ? 'under' : 
                       totalCalories > dailyTarget + 200 ? 'over' : 'on_track'

  // Remove food item
  const handleRemoveItem = (timeSlot, id) => {
    if (dietMode === 'auto') {
      alert('Switch to "Customize Myself" mode to edit the diet plan')
      return
    }
    
    setDietPlan(prev => ({
      ...prev,
      [timeSlot]: prev[timeSlot].filter(item => item.id !== id)
    }))
  }

  // Update quantity
  const handleUpdateQuantity = (timeSlot, id, newQuantity) => {
    if (dietMode === 'auto') {
      alert('Switch to "Customize Myself" mode to edit the diet plan')
      return
    }
    
    if (newQuantity < 1) return
    
    setDietPlan(prev => ({
      ...prev,
      [timeSlot]: prev[timeSlot].map(item => 
        item.id === id 
          ? { 
              ...item, 
              quantity: newQuantity,
              calories: Math.round((item.calories / item.quantity) * newQuantity)
            }
          : item
      )
    }))
  }

  // Add new food item
  const handleAddFood = (timeSlot, foodId) => {
    if (dietMode === 'auto') {
      alert('Switch to "Customize Myself" mode to edit the diet plan')
      return
    }
    
    const food = availableFoods.find(f => f.id === foodId)
    if (!food) return
    
    const newItem = {
      id: Date.now(),
      name: food.name,
      quantity: 100,
      unit: 'g',
      calories: food.caloriesPer100g,
      category: food.category,
      time: 'Custom'
    }
    
    setDietPlan(prev => ({
      ...prev,
      [timeSlot]: [...prev[timeSlot], newItem]
    }))
  }

  // Reset to auto-generated diet
  const handleResetToAuto = () => {
    if (window.confirm('Reset to auto-generated diet plan? Your customizations will be lost.')) {
      setDietMode('auto')
      // Reset to original diet plan
      setDietPlan({
        morning: [
          { id: 1, name: 'Warm Water with Lemon', quantity: 200, unit: 'ml', calories: 5, category: 'Beverage', time: '6:00 AM' },
          { id: 2, name: 'Oats Porridge', quantity: 150, unit: 'g', calories: 130, category: 'Breakfast', time: '8:00 AM' },
          { id: 3, name: 'Almonds (Soaked)', quantity: 10, unit: 'pieces', calories: 70, category: 'Snack', time: '10:00 AM' }
        ],
        afternoon: [
          { id: 4, name: 'Chapati (2 pieces)', quantity: 2, unit: 'pieces', calories: 140, category: 'Lunch', time: '1:00 PM' },
          { id: 5, name: 'Mixed Vegetable Sabzi', quantity: 200, unit: 'g', calories: 120, category: 'Lunch', time: '1:00 PM' },
          { id: 6, name: 'Dal', quantity: 150, unit: 'g', calories: 100, category: 'Lunch', time: '1:00 PM' },
          { id: 7, name: 'Curd', quantity: 100, unit: 'g', calories: 60, category: 'Lunch', time: '1:00 PM' }
        ],
        evening: [
          { id: 8, name: 'Fruit Salad', quantity: 150, unit: 'g', calories: 80, category: 'Snack', time: '5:00 PM' },
          { id: 9, name: 'Herbal Tea', quantity: 200, unit: 'ml', calories: 2, category: 'Beverage', time: '5:30 PM' },
          { id: 10, name: 'Vegetable Khichdi', quantity: 200, unit: 'g', calories: 180, category: 'Dinner', time: '8:00 PM' },
          { id: 11, name: 'Milk (Warm)', quantity: 150, unit: 'ml', calories: 90, category: 'Dinner', time: '9:30 PM' }
        ]
      })
    }
  }

  return (
    <div className="space-y-8">
      {/* Section 1: Diet Mode Selector */}
      <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Diet Plan System</h2>
        <p className="text-gray-600 mb-6">Personalized Ayurvedic diet planning with customization options</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button
            onClick={() => setDietMode('auto')}
            className={`p-4 rounded-xl border-2 transition-all ${
              dietMode === 'auto'
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center mr-3 ${
                dietMode === 'auto' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
              }`}>
                ✅
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Auto-generated Diet</div>
                <div className="text-sm text-gray-600">Default</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => setDietMode('custom')}
            className={`p-4 rounded-xl border-2 transition-all ${
              dietMode === 'custom'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center mr-3 ${
                dietMode === 'custom' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
              }`}>
                ✏️
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Customize Myself</div>
                <div className="text-sm text-gray-600">Edit quantities, add/remove items</div>
              </div>
            </div>
          </button>

          <button
            disabled
            className="p-4 rounded-xl border-2 border-gray-200 opacity-50 cursor-not-allowed"
          >
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center mr-3 text-gray-500">
                👨‍⚕️
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Doctor Review</div>
                <div className="text-sm text-gray-600">Coming Soon</div>
              </div>
            </div>
          </button>
        </div>

        <p className="text-gray-600 text-sm">
          {dietMode === 'auto' 
            ? 'You are viewing an auto-generated diet plan based on Ayurvedic principles.' 
            : dietMode === 'custom'
            ? 'You can now customize your diet plan. Click on items to edit.'
            : 'Doctor review feature will be available in future release.'
          }
        </p>
        
        {/* Diet chart will auto-adjust using dosha + calorie data */}
        <div className="mt-4 text-xs text-gray-500">
          Note: Diet chart will auto-adjust using dosha balance and calorie data in future updates.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - Daily Diet Plan */}
        <div className="lg:col-span-2 space-y-8">
          {/* Section 2: Daily Diet Plan */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Daily Diet Plan</h3>
            
            <div className="space-y-6">
              {/* Morning Section */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl shadow-md p-6 border border-amber-200">
                <div className="flex items-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center mr-3">
                    <span className="text-xl">🌅</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Morning</h4>
                    <p className="text-sm text-gray-600">6:00 AM - 12:00 PM</p>
                  </div>
                  {dietMode === 'custom' && (
                    <button
                      onClick={() => {
                        const select = window.prompt('Select food to add (101-107): Apple, Banana, Rice, Dal, Chapati, Milk, Nuts Mix')
                        if (select) {
                          const foodId = parseInt(select)
                          if (foodId >= 101 && foodId <= 107) {
                            handleAddFood('morning', foodId)
                          }
                        }
                      }}
                      className="ml-auto px-3 py-1.5 text-sm bg-white border border-amber-300 text-amber-700 rounded-lg hover:bg-amber-50"
                    >
                      + Add Food
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {dietPlan.morning.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-lg border border-amber-100">
                      <div className="flex-1">
                        <div className="flex items-center">
                          <div className="font-medium text-gray-900">{item.name}</div>
                          {dietMode === 'custom' && (
                            <button
                              onClick={() => handleRemoveItem('morning', item.id)}
                              className="ml-2 text-red-500 hover:text-red-700"
                            >
                              ×
                            </button>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {item.time} • {item.category}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="font-medium text-gray-900">{item.calories} kcal</div>
                          <div className="text-sm text-gray-600">calories</div>
                        </div>
                        
                        {dietMode === 'custom' && (
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleUpdateQuantity('morning', item.id, item.quantity - 1)}
                              className="h-6 w-6 rounded-full border border-gray-300 flex items-center justify-center"
                            >
                              -
                            </button>
                            <div className="w-16 text-center">
                              <div className="font-medium">{item.quantity} {item.unit}</div>
                            </div>
                            <button
                              onClick={() => handleUpdateQuantity('morning', item.id, item.quantity + 1)}
                              className="h-6 w-6 rounded-full border border-gray-300 flex items-center justify-center"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Afternoon Section */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-md p-6 border border-green-200">
                <div className="flex items-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center mr-3">
                    <span className="text-xl">🌞</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Afternoon</h4>
                    <p className="text-sm text-gray-600">12:00 PM - 5:00 PM</p>
                  </div>
                  {dietMode === 'custom' && (
                    <button
                      onClick={() => {
                        const select = window.prompt('Select food to add (101-107): Apple, Banana, Rice, Dal, Chapati, Milk, Nuts Mix')
                        if (select) {
                          const foodId = parseInt(select)
                          if (foodId >= 101 && foodId <= 107) {
                            handleAddFood('afternoon', foodId)
                          }
                        }
                      }}
                      className="ml-auto px-3 py-1.5 text-sm bg-white border border-green-300 text-green-700 rounded-lg hover:bg-green-50"
                    >
                      + Add Food
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {dietPlan.afternoon.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-lg border border-green-100">
                      <div className="flex-1">
                        <div className="flex items-center">
                          <div className="font-medium text-gray-900">{item.name}</div>
                          {dietMode === 'custom' && (
                            <button
                              onClick={() => handleRemoveItem('afternoon', item.id)}
                              className="ml-2 text-red-500 hover:text-red-700"
                            >
                              ×
                            </button>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {item.time} • {item.category}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="font-medium text-gray-900">{item.calories} kcal</div>
                          <div className="text-sm text-gray-600">calories</div>
                        </div>
                        
                        {dietMode === 'custom' && (
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleUpdateQuantity('afternoon', item.id, item.quantity - 1)}
                              className="h-6 w-6 rounded-full border border-gray-300 flex items-center justify-center"
                            >
                              -
                            </button>
                            <div className="w-16 text-center">
                              <div className="font-medium">{item.quantity} {item.unit}</div>
                            </div>
                            <button
                              onClick={() => handleUpdateQuantity('afternoon', item.id, item.quantity + 1)}
                              className="h-6 w-6 rounded-full border border-gray-300 flex items-center justify-center"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Evening Section */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-md p-6 border border-blue-200">
                <div className="flex items-center mb-4">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center mr-3">
                    <span className="text-xl">🌙</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">Evening</h4>
                    <p className="text-sm text-gray-600">5:00 PM - 10:00 PM</p>
                  </div>
                  {dietMode === 'custom' && (
                    <button
                      onClick={() => {
                        const select = window.prompt('Select food to add (101-107): Apple, Banana, Rice, Dal, Chapati, Milk, Nuts Mix')
                        if (select) {
                          const foodId = parseInt(select)
                          if (foodId >= 101 && foodId <= 107) {
                            handleAddFood('evening', foodId)
                          }
                        }
                      }}
                      className="ml-auto px-3 py-1.5 text-sm bg-white border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50"
                    >
                      + Add Food
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {dietPlan.evening.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-lg border border-blue-100">
                      <div className="flex-1">
                        <div className="flex items-center">
                          <div className="font-medium text-gray-900">{item.name}</div>
                          {dietMode === 'custom' && (
                            <button
                              onClick={() => handleRemoveItem('evening', item.id)}
                              className="ml-2 text-red-500 hover:text-red-700"
                            >
                              ×
                            </button>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {item.time} • {item.category}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="font-medium text-gray-900">{item.calories} kcal</div>
                          <div className="text-sm text-gray-600">calories</div>
                        </div>
                        
                        {dietMode === 'custom' && (
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleUpdateQuantity('evening', item.id, item.quantity - 1)}
                              className="h-6 w-6 rounded-full border border-gray-300 flex items-center justify-center"
                            >
                              -
                            </button>
                            <div className="w-16 text-center">
                              <div className="font-medium">{item.quantity} {item.unit}</div>
                            </div>
                            <button
                              onClick={() => handleUpdateQuantity('evening', item.id, item.quantity + 1)}
                              className="h-6 w-6 rounded-full border border-gray-300 flex items-center justify-center"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 5: Ayurvedic Guidance */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl shadow-md p-6 border border-purple-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Ayurvedic Guidance</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center mb-2">
                  <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <span className="text-purple-600">🍲</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Meal Preparation</h4>
                </div>
                <p className="text-sm text-gray-600">Prefer freshly cooked meals over stored or processed foods for optimal digestion.</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center mb-2">
                  <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <span className="text-purple-600">⏰</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Eating Schedule</h4>
                </div>
                <p className="text-sm text-gray-600">Maintain regular meal times. The largest meal should ideally be during lunch hours.</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center mb-2">
                  <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <span className="text-purple-600">🌙</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Evening Meals</h4>
                </div>
                <p className="text-sm text-gray-600">Keep dinner light and at least 2-3 hours before bedtime for better sleep quality.</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center mb-2">
                  <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                    <span className="text-purple-600">🍎</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Mindful Eating</h4>
                </div>
                <p className="text-sm text-gray-600">Eat according to hunger, chew thoroughly, and avoid distractions during meals.</p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-purple-100 rounded-lg">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-purple-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-gray-700">
                  These are general Ayurvedic principles for healthy eating. Individual needs may vary based on Prakriti and health status.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Calorie Tracking and Customization */}
        <div className="space-y-8">
          {/* Section 3: Calorie Tracking */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Calorie Tracking</h3>
            
            <div className="space-y-6">
              <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <div className="text-4xl font-bold text-gray-900 mb-2">{totalCalories}</div>
                <div className="text-gray-600 mb-4">Calories planned via diet chart</div>
                
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Daily Target: {dailyTarget} kcal</span>
                    <span>Difference: {Math.abs(totalCalories - dailyTarget)} kcal</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${
                        calorieStatus === 'under' ? 'bg-amber-500' :
                        calorieStatus === 'over' ? 'bg-red-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(100, (totalCalories / dailyTarget) * 100)}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                  calorieStatus === 'under' ? 'bg-amber-100 text-amber-800' :
                  calorieStatus === 'over' ? 'bg-red-100 text-red-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {calorieStatus === 'under' ? 'Under Target' :
                   calorieStatus === 'over' ? 'Over Target' :
                   'On Track'}
                </div>
              </div>
              
              {/* Calorie targets will be personalized using BMI & activity level */}
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center">
                  <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-sm text-gray-700">
                    Calorie targets will be personalized using BMI, activity level, and dosha balance in future updates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Customization Controls */}
          <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Customization Options</h3>
            
            <div className="space-y-4">
              {dietMode === 'custom' ? (
                <>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Editing Mode Active</h4>
                    <p className="text-sm text-gray-600 mb-3">You can now:</p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                        Click × to remove items
                      </li>
                      <li className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                        Use + - to adjust quantities
                      </li>
                      <li className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                        Click "Add Food" to add items
                      </li>
                    </ul>
                  </div>
                  
                  <button
                    onClick={handleResetToAuto}
                    className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                  >
                    Reset to Auto-generated Diet
                  </button>
                  
                  <div className="text-xs text-gray-500 text-center">
                    Doctor edits will override user changes in future versions
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">View Mode Active</h4>
                    <p className="text-sm text-gray-600">
                      Switch to "Customize Myself" mode to edit quantities, remove items, or add new foods.
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setDietMode('custom')}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
                  >
                    Switch to Customization Mode
                  </button>
                  
                  <div className="text-xs text-gray-500 text-center">
                    {/* Doctor edits will override user changes */}
                    Note: Doctor edits will override user changes when doctor review feature is enabled.
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Available Foods for Customization */}
          {dietMode === 'custom' && (
            <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Available Foods</h3>
              <p className="text-sm text-gray-600 mb-4">Click "Add Food" in any time slot and enter the ID:</p>
              
              <div className="space-y-3">
                {availableFoods.map((food) => (
                  <div key={food.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-gray-900">{food.name}</div>
                        <div className="text-sm text-gray-600">ID: {food.id} • {food.category}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-gray-900">{food.caloriesPer100g}</div>
                        <div className="text-xs text-gray-500">cal/100g</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DietChart