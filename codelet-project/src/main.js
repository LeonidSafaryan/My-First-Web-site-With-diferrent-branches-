import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <header>
    <div>
      <div class="div">
        <img src="https://codelet.app/screenshots/QuestionListGooglePixel6.png" class="heraxos" />
        <img src="https://codelet.app/logos/google_play.png" class="app" />
      </div>
      <div class="div">
        <img src="https://codelet.app/screenshots/iPhoneQuestionList.png" class="heraxos" />
        <img src="https://codelet.app/logos/app_store.png" class="app" />
      </div>
      </div>      
      <div class="div">
        <div class="div">
          <img class="logo" src="https://codelet.app/logos/logo-large-blue.png">
          <p class="p">Codelet is a mobile app that quickly prepares software</br> developers for technical interviews.</p>
          <button class="btn">Learn more</button>  
        </div>
      </div>
    </header>
  </div>
`

setupCounter(document.querySelector('#counter'))
