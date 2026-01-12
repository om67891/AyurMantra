import React from 'react'

const DoshaOverview = () => {
  const doshaData = [
    {
      name: 'Vata',
      value: 32,
      status: 'Balanced',
      statusColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      color: 'blue',
      description: 'Air + Ether • Movement principle'
    },
    {
      name: 'Pitta',
      value: 45,
      status: 'Mildly Elevated',
      statusColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      color: 'amber',
      description: 'Fire + Water • Transformation principle'
    },
    {
      name: 'Kapha',
      value: 48,
      status: 'Mildly Elevated',
      statusColor: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      color: 'green',
      description: 'Earth + Water • Structure principle'
    }
  ]

  const getColorClass = (color, type) => {
    const colors = {
      blue: {
        bg: 'bg-blue-500',
        text: 'text-blue-500',
        light: 'bg-blue-100'
      },
      amber: {
        bg: 'bg-amber-500',
        text: 'text-amber-500',
        light: 'bg-amber-100'
      },
      green: {
        bg: 'bg-green-500',
        text: 'text-green-500',
        light: 'bg-green-100'
      }
    }
    return colors[color][type]
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {doshaData.map((dosha) => (
        <div 
          key={dosha.name}
          className={`${dosha.bgColor} rounded-2xl shadow-md p-6 border ${dosha.borderColor}`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{dosha.name} Dosha</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getColorClass(dosha.color, 'light')} ${getColorClass(dosha.color, 'text')}`}>
              {dosha.status}
            </span>
          </div>
          
          <div className="mb-6">
            <div className="flex items-end justify-between mb-2">
              <span className={`text-4xl font-bold ${getColorClass(dosha.color, 'text')}`}>
                {dosha.value}%
              </span>
              <span className="text-sm text-gray-500">Balance level</span>
            </div>
            
            {/* Progress bar */}
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getColorClass(dosha.color, 'bg')}`}
                style={{ width: `${dosha.value}%` }}
              ></div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-gray-600">{dosha.description}</p>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center text-sm text-gray-500">
                <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {dosha.value < 40 ? 'Balanced' : dosha.value < 60 ? 'Monitor' : 'Needs attention'}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default DoshaOverview