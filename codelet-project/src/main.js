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
    <div id="div">
      <div class="div1">
        <img src="https://codelet.app/icons/bird.png" class="icon" />
        <h1>Learn anywhere</h1>
        <p class="p2">Practice coding questions anywhere and</br> anytime</p>
      </div>
      <div class="div1">
        <img src="https://codelet.app/icons/mobile.png" class="icon" />
        <h1>Master The Process</h1>
        <p class="p2">Become an expert at identifying and</br> analyzing core patterns and approaches</p>
      </div>
      <div class="div1">
        <img src="https://codelet.app/icons/analytics.png" class="icon" />
        <h1>View Your Progress</h1>
        <p class="p2">View how well you’re doing and where you</br> can improve</p>
      </div>
    </div>
    <footer>
      <p class="p3">Home</p>
      <p class="p3">Terms & Conditions</p>
      <p class="p3">Privacy Policy</p>
      <p class="p3">Leave Feedback</p>
    </footer>
    </div>
`

setupCounter(document.querySelector('#counter'))
