import React from 'react'

const AlertsPanel = () => {
  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Pitta Imbalance Detected',
      description: 'Elevated Pitta may cause digestive discomfort. Consider cooling foods.',
      icon: '🔥',
      color: 'amber',
      time: '2 hours ago',
      action: 'View dietary suggestions'
    },
    {
      id: 2,
      type: 'info',
      title: 'Seasonal Advisory: Grishma (Summer)',
      description: 'Summer season increases Pitta. Stay hydrated and favor sweet, bitter foods.',
      icon: '☀️',
      color: 'blue',
      time: '1 day ago',
      action: 'Seasonal regimen'
    },
    {
      id: 3,
      type: 'suggestion',
      title: 'Diet Correction Suggested',
      description: 'Your recent meals show excess sour and salty tastes. Balance with sweet and bitter.',
      icon: '🥗',
      color: 'green',
      time: '3 days ago',
      action: 'Adjust meal plan'
    },
    {
      id: 4,
      type: 'reminder',
      title: 'Daily Routine Check',
      description: 'Maintain consistent meal times and include morning oil massage (Abhyanga).',
      icon: '🕰️',
      color: 'purple',
      time: '1 week ago',
      action: 'View Dinacharya'
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      amber: 'border-amber-200 bg-amber-50',
      blue: 'border-blue-200 bg-blue-50',
      green: 'border-green-200 bg-green-50',
      purple: 'border-purple-200 bg-purple-50'
    }
    return colors[color] || 'border-gray-200 bg-white'
  }

  const getTypeBadge = (type) => {
    const types = {
      warning: { text: 'Warning', color: 'bg-amber-100 text-amber-800' },
      info: { text: 'Info', color: 'bg-blue-100 text-blue-800' },
      suggestion: { text: 'Suggestion', color: 'bg-green-100 text-green-800' },
      reminder: { text: 'Reminder', color: 'bg-purple-100 text-purple-800' }
    }
    return types[type] || { text: 'Alert', color: 'bg-gray-100 text-gray-800' }
  }

  return (
    <div className="space-y-4">
      {alerts.map((alert) => {
        const typeBadge = getTypeBadge(alert.type)
        
        return (
          <div 
            key={alert.id}
            className={`${getColorClasses(alert.color)} rounded-xl border p-5 transition-all hover:shadow-md`}
          >
            <div className="flex items-start">
              <div className="mr-4 text-2xl">{alert.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{alert.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeBadge.color}`}>
                    {typeBadge.text}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{alert.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{alert.time}</span>
                  <button className="text-sm font-medium text-gray-700 hover:text-gray-900">
                    {alert.action} →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AlertsPanel