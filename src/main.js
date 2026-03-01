import './style.css'
import { setupFab } from './fab.js'
import { setupPostIt } from './post-it.js'

document.querySelector('#app').innerHTML = `
<div id="main" class="absolute h-screen w-full overflow-hidden">
  <h1 class="text-6xl font-extrabold p-4">Fat<span class="text-secondary">Max</span>.se</h1>
  <img
    class="absolute h-full w-full object-cover inset-0 object-[50%_25%]"
    src="/me.webp"
    alt="Modern building architecture"
  />
</div>
<div id="post-it" class="absolute z-10 h-screen w-full overflow-hidden"></div>
`

setupFab(document.querySelector('#main'))
setupPostIt(document.querySelector('#notes'))