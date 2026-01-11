import './style.css'

/*const SCREEN = 'guardian' // change to 'home' to switch
if (SCREEN === 'guardian') {
  app.innerHTML = `
    <div class="min-h-screen bg-gray-100 flex justify-center">
      <div class="w-full max-w-sm px-4 py-6">

        <!-- Emergency Banner -->
        <div class="bg-red-600 text-white rounded-2xl p-4 mb-4">
          <h1 class="font-semibold text-lg">SOS ACTIVE</h1>
          <p class="text-sm opacity-90">
            Ishita triggered an emergency alert
          </p>
        </div>

        <!-- Location Card -->
        <div class="bg-white rounded-xl shadow p-4 mb-4">
          <p class="text-sm text-gray-500">Last known location</p>
          <p class="font-medium mt-1">
            Near Apollo Medical, Seawoods Road
          </p>
          <p class="text-xs text-gray-400 mt-1">
            Updated 1 minute ago
          </p>
        </div>

        <!-- AI Context -->
        <div class="bg-white rounded-xl shadow p-4 mb-4">
          <p class="text-sm font-medium mb-1">AI Context</p>
          <p class="text-sm text-gray-600">
            User has been stationary for 4 minutes in a residential area.
            Time of day and movement pattern indicate potential risk.
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="grid grid-cols-2 gap-3">
          <button class="bg-blue-600 text-white py-3 rounded-xl">
            Call User
          </button>
          <button class="bg-black text-white py-3 rounded-xl">
            Navigate
          </button>
        </div>

      </div>
    </div>
  `
}
  */

const app = document.getElementById('app')

app.innerHTML = `
  <div class="min-h-screen bg-gray-50 flex justify-center">
    <div class="w-full max-w-sm px-4 py-6">

      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div>
          <h1 class="text-lg font-semibold">You’re safe and protected</h1>
          <p class="text-sm text-gray-500">Emergency features ready</p>
        </div>
        <div class="w-9 h-9 rounded-full bg-green-500 text-white flex items-center justify-center text-sm">
          IS
        </div>
      </div>

      <!-- SOS Button -->
      <div class="bg-white rounded-2xl shadow p-6 flex flex-col items-center mb-6">
        <div
  id="sos-btn"
  class="w-44 h-44 rounded-full bg-red-500 flex items-center justify-center text-white text-xl font-semibold select-none"
>
         HOLD SOS
        </div>
        <p class="text-xs text-gray-500 mt-4 text-center">
          Press & hold for 3 seconds
        </p>
      </div>

      <!-- Feature Cards -->
      <div class="space-y-3">
        ${featureCard('📞', 'Smart Fake Call', 'Discreet exit option')}
        ${featureCard('⏱️', 'Safety Timer', 'Auto alert if delayed')}
        ${featureCard('🛡️', 'Guardians', '2 trusted contacts')}
      </div>

    </div>
  </div>
`

function featureCard(icon, title, subtitle) {
  return `
    <div class="bg-white p-4 rounded-xl shadow flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-blue-500 text-white flex items-center justify-center">
          ${icon}
        </div>
        <div>
          <p class="font-medium">${title}</p>
          <p class="text-xs text-gray-500">${subtitle}</p>
        </div>
      </div>
      <span class="text-gray-400">›</span>
    </div>
  `
}

const sosBtn = document.getElementById('sos-btn')

let holdTimer = null
let isActive = false

sosBtn.addEventListener('mousedown', startHold)
sosBtn.addEventListener('touchstart', startHold)

sosBtn.addEventListener('mouseup', cancelHold)
sosBtn.addEventListener('mouseleave', cancelHold)
sosBtn.addEventListener('touchend', cancelHold)

function startHold() {
  if (isActive) return

  sosBtn.classList.add('bg-red-700')
  sosBtn.textContent = 'HOLDING...'

  holdTimer = setTimeout(() => {
    activateSOS()
  }, 3000)
}

function cancelHold() {
  if (isActive) return

  clearTimeout(holdTimer)
  sosBtn.classList.remove('bg-red-700')
  sosBtn.textContent = 'HOLD SOS'
}

function activateSOS() {
  isActive = true
  sosBtn.classList.remove('bg-red-700')
  sosBtn.classList.add('bg-black')
  sosBtn.textContent = 'SOS ACTIVE'
}
