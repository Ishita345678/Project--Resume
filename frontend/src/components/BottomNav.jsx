export default function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "guardians", label: "Guardians", icon: "👥" },
    { id: "location", label: "Location", icon: "📍" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-pink-100">
      <div className="max-w-sm mx-auto flex justify-between px-6 py-2">
        {tabs.map((tab) => {
          const active = activeTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex flex-col items-center text-xs"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-1
                  ${
                    active
                      ? "bg-pink-500 text-white"
                      : "text-gray-400"
                  }`}
              >
                {tab.icon}
              </div>
              <span
                className={
                  active ? "text-pink-600" : "text-gray-400"
                }
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
