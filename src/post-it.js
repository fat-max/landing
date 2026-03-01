export function setupPostIt(element) {
  const todos = [{
    type: 'amber',
    note: 'App-idé: mappa flöde till musik, sända instruktioner BLE',
  }, {
    type: 'green',
    note: 'Gjuta och fräsa ny mastfot',
  }, {
    type: 'blue',
    note: 'Tvätta båten',
  }]

  const noteSize = 224
  let height = window.innerHeight - noteSize
  let width = window.innerWidth - noteSize

  function debounce(func) {
    let timer

    return function(event) {
      if (timer) clearTimeout(timer) 
      timer = setTimeout(func, 100, event)
    };
  }

  function randFloat() {
    const [ randomInt ] = crypto.getRandomValues( new Uint32Array( 1 ) )
    const maxInt = 4294967295

    return ( randomInt / ( maxInt + 1 ) )
  }

  function randRange( min, max ) {
    return ( min + Math.floor(randFloat() * ( max - min + 1 )))
  }

  function postIt() {
    document.querySelectorAll('.post-it').forEach(e => e.remove())

    todos.forEach((todo, i) => {
      const top = randRange(0, height)
      const left = randRange(0, width)
      const deg = randRange(-30, 30)

      document.querySelector('#post-it').innerHTML += `
      <div class="post-it" style="top:${top}px;left:${left}px;rotate:${deg}deg;">
          ${todo.note}
      </div>
      `
    })
  }

  window.addEventListener('resize', debounce(function(event) {
    height = window.innerHeight - noteSize
    width = window.innerWidth - noteSize
    if (element.checked)
      postIt()
  }), true)
  
  element.addEventListener('change', (event) => {
    event.currentTarget.checked ? postIt() : document.querySelectorAll('.post-it').forEach(e => e.remove())
  })
}
