import React from 'react'

const DoctorPortal = () => {
  const patients = [
    { id: 1, name: 'Rajesh Kumar', age: 45, prakriti: 'Vata-Pitta', lastVisit: '2024-03-10', status: 'Active' },
    { id: 2, name: 'Sunita Patel', age: 38, prakriti: 'Kapha', lastVisit: '2024-03-12', status: 'Follow-up' },
    { id: 3, name: 'Arjun Singh', age: 52, prakriti: 'Pitta-Kapha', lastVisit: '2024-03-08', status: 'Active' },
    { id: 4, name: 'Meera Reddy', age: 29, prakriti: 'Vata', lastVisit: '2024-03-05', status: 'Inactive' }
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
        <div className="mb-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Doctor Portal</h1>
              <p className="text-gray-600 mt-2">Ayurvedic practitioner dashboard</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white text-lg font-bold">
                DR
              </div>
              <div>
                <div className="font-semibold text-gray-900">Dr. Sharma</div>
                <div className="text-sm text-gray-500">Ayurvedacharya</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="text-2xl font-bold text-blue-600 mb-2">24</div>
              <div className="text-sm font-medium text-gray-900">Total Patients</div>
              <div className="text-xs text-gray-600">Active cases</div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="text-2xl font-bold text-amber-600 mb-2">8</div>
              <div className="text-sm font-medium text-gray-900">Today's Appointments</div>
              <div className="text-xs text-gray-600">Scheduled</div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="text-2xl font-bold text-green-600 mb-2">4</div>
              <div className="text-sm font-medium text-gray-900">Follow-ups</div>
              <div className="text-xs text-gray-600">Pending review</div>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <div className="text-2xl font-bold text-purple-600 mb-2">92%</div>
              <div className="text-sm font-medium text-gray-900">Adherence Rate</div>
              <div className="text-xs text-gray-600">Patient compliance</div>
            </div>
          </div>

          {/* Patient List */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recent Patients</h2>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium text-sm hover:bg-green-700">
                + Add New Patient
              </button>
            </div>

            <div className="overflow-hidden border border-gray-200 rounded-xl">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Age</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prakriti</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Visit</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {patients.map((patient) => (
                    <tr key={patient.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{patient.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">{patient.age}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {patient.prakriti}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">{patient.lastVisit}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          patient.status === 'Active' ? 'bg-green-100 text-green-800' :
                          patient.status === 'Follow-up' ? 'bg-amber-100 text-amber-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {patient.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                          View →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Doctor Tools */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8 border border-blue-200">
            <div className="max-w-3xl mx-auto text-center">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 mx-auto mb-6 flex items-center justify-center">
                <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced Doctor Tools</h3>
              <p className="text-gray-600 mb-6">
                This portal will provide advanced features for Ayurvedic practitioners including 
                patient management, dosha analysis override, personalized treatment plans, 
                and clinical decision support.
              </p>
              <div className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-100 text-blue-800 rounded-lg font-medium">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Available in Phase F</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorPortal