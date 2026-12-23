// 174: must stay first — it wraps fetch on iOS before the data client is created (see readCache174).
import './utils/readCache174'
import { createRoot } from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import App from './App.tsx'
import './index.css'
import { installNativeKeyboardViewport } from './lib/nativeKeyboardViewport'
import { installRoom199 } from './utils/room199'
import { installShowOpened200 } from './utils/showOpened200'

if (Capacitor.isNativePlatform()) {
  document.documentElement.classList.add('matchrim-native-platform')
  installNativeKeyboardViewport()
  installRoom199()
  installShowOpened200()
}

createRoot(document.getElementById("root")!).render(<App />);
