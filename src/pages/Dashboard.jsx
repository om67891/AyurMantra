import React, { useState, useEffect } from 'react'
import { useOutletContext, useNavigate } from 'react-router-dom'
import DoshaOverview from '../components/dashboard/DoshaOverview'
import AlertsPanel from '../components/dashboard/AlertsPanel'
import QuickActions from '../components/dashboard/QuickActions'
import DailySnapshot from '../components/dashboard/DailySnapshot'
import SeasonalPreview from '../components/dashboard/SeasonalPreview'

const Dashboard = () => {
  const { prakritiStatus, userPrakriti, onSkipPrakriti } = useOutletContext()
  const navigate = useNavigate()
  
  // State for seasonal alerts
  const [seasonalAlerts, setSeasonalAlerts] = useState([
    {
      id: 1,
      type: 'seasonal',
      title: 'Seasonal Adjustment Suggested',
      description: 'Current season (Grishma/Summer) may increase Pitta. Consider dietary adjustments.',
      icon: '🌞',
      color: 'amber',
      time: 'Today',
      action: 'View seasonal tips'
    }
  ])

  // Mock data for dashboard
  const prakritiData = {
    primary: 'Kapha',
    secondary: 'Pitta',
    description: 'Steady and methodical with strong digestion'
  }

  // Handle assessment start
  const handleStartAssessment = () => {
    navigate('/questionnaire')
  }

  // Dismiss seasonal alert
  const dismissSeasonalAlert = (id) => {
    setSeasonalAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  // Add diet customization alert (mock trigger)
  const triggerDietCustomizationAlert = () => {
    const newAlert = {
      id: Date.now(),
      type: 'diet',
      title: 'Diet Customization Recommended',
      description: 'Your food log shows room for improvement. Consider customizing your diet plan.',
      icon: '🥗',
      color: 'green',
      time: 'Just now',
      action: 'Customize diet'
    }
    setSeasonalAlerts(prev => [newAlert, ...prev])
  }

  return (
    <div className="space-y-8">
      {/* Welcome header with prakriti status */}
      <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, Priya</h1>
            <p className="text-gray-600 mt-1">Your Ayurvedic health dashboard for today</p>
          </div>
          <div className="text-sm text-gray-500">
            {new Date().toLocaleDateString('en-IN', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        {/* Prakriti status warning/status */}
        {prakritiStatus === 'not_started' && (
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                  <svg className="h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Prakriti Assessment Required</h3>
                  <p className="text-sm text-gray-600">Complete your Ayurvedic constitution analysis for personalized recommendations</p>
                </div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={handleStartAssessment}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                >
                  Start Assessment
                </button>
                <button
                  onClick={onSkipPrakriti}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                >
                  Skip for Now
                </button>
              </div>
            </div>
          </div>
        )}

        {prakritiStatus === 'skipped' && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Prakriti Assessment Pending</h3>
                  <p className="text-sm text-gray-600">Personalized features will be limited until you complete your Prakriti assessment</p>
                </div>
              </div>
              <button
                onClick={handleStartAssessment}
                className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
              >
                Complete Assessment
              </button>
            </div>
          </div>
        )}

        {/* Seasonal and Diet Alerts */}
        {seasonalAlerts.length > 0 && (
          <div className="mt-6 space-y-3">
            {seasonalAlerts.map((alert) => (
              <div key={alert.id} className={`p-4 rounded-lg border ${
                alert.type === 'seasonal' ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'
              }`}>
                <div className="flex justify-between items-start">
                  <div className="flex items-start">
                    <div className="text-xl mr-3">{alert.icon}</div>
                    <div>
                      <h4 className="font-medium text-gray-900">{alert.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                      <div className="flex items-center mt-2">
                        <span className="text-xs text-gray-500">{alert.time}</span>
                        <button 
                          onClick={() => {
                            if (alert.type === 'seasonal') {
                              // In a real app, this would navigate to seasonal tips
                              alert('Navigating to seasonal tips...')
                            } else {
                              // Navigate to diet chart
                              navigate('/diet-chart')
                            }
                          }}
                          className="ml-4 text-sm font-medium text-green-600 hover:text-green-700"
                        >
                          {alert.action} →
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => dismissSeasonalAlert(alert.id)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
            
            {/* Test button for demo purposes */}
            <div className="text-right">
              <button
                onClick={triggerDietCustomizationAlert}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                + Trigger test alert
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Section 1: Dosha Overview */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Dosha Balance Overview</h2>
            <DoshaOverview />
          </section>

          {/* Section 2: Prakriti Summary - Conditionally shown based on status */}
          {prakritiStatus === 'completed' && userPrakriti && (
            <section>
              <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Your Prakriti Profile</h3>
                    <div className="mt-4">
                      <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-green-50 to-amber-50 text-gray-900 border border-green-100">
                        <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                        {userPrakriti}
                      </span>
                      <p className="mt-3 text-gray-600">
                        Based on your assessment, you have a {userPrakriti.toLowerCase()} constitution. 
                        This understanding helps personalize your Ayurvedic recommendations.
                      </p>
                      <div className="mt-4 flex items-center text-sm text-gray-500">
                        <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Assessment completed • Based on NAMAYUSH guidelines
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <button 
                      className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50"
                      onClick={() => navigate('/questionnaire')}
                    >
                      View Details
                    </button>
                    <p className="mt-2 text-xs text-gray-500">Detailed report available</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Placeholder Prakriti section for skipped/not started */}
          {prakritiStatus !== 'completed' && (
            <section>
              <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Prakriti Assessment</h3>
                    <div className="mt-4">
                      <p className="text-gray-600">
                        Complete your Ayurvedic constitution analysis to unlock personalized 
                        diet plans, lifestyle recommendations, and health insights.
                      </p>
                      <div className="mt-4 flex items-center text-sm text-gray-500">
                        <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {prakritiStatus === 'skipped' ? 'Assessment skipped' : 'Assessment not started'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <button
                      onClick={handleStartAssessment}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700"
                    >
                      Start Assessment
                    </button>
                    <p className="mt-2 text-xs text-gray-500">15 questions • 5 minutes</p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Section 3: Health Alerts & Advisories */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Health Alerts & Advisories</h2>
            <AlertsPanel />
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-8">
          {/* Section 4: Quick Actions Panel */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <QuickActions />
          </section>

          {/* Section 5: Daily Snapshot */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Snapshot</h2>
            <DailySnapshot />
          </section>

          {/* Section 6: Seasonal Context Preview */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Seasonal Context</h2>
            <SeasonalPreview />
          </section>
        </div>
      </div>
    </div>
  )
}

export default Dashboard