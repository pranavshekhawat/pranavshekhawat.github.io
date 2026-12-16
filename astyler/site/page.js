const faq = document.querySelector('#help')
const trigger = document.querySelector('#help-link')
if (typeof faq.showModal === 'function') {
  const openHelp = event => {
    if (event) event.preventDefault()
    if (!faq.open) faq.showModal()
  }
  trigger.addEventListener('click', openHelp)
  document.querySelector('#close-help').addEventListener('click', event => {
    event.preventDefault()
    faq.close()
  })
  faq.addEventListener('close', () => {
    if (location.hash === '#help') history.replaceState(null, '', location.pathname + location.search)
    trigger.focus()
  })
  faq.addEventListener('click', event => {
    const bounds = faq.getBoundingClientRect()
    if (event.target === faq && (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom)) faq.close()
  })
  if (location.hash === '#help') openHelp()
  window.addEventListener('hashchange', () => { if (location.hash === '#help') openHelp() })
}

const sets = {
  looks: [
    [[0, 'Burgundy leather jacket with cream trousers'], [1, 'Olive overshirt with charcoal trousers'], [3, 'Striped blue shirt with wide-leg jeans']],
    [[7, 'Sand linen shirt with ecru chinos'], [2, 'Long black dress and a shoulder bag'], [9, 'Denim jacket and stone trousers']],
    [[6, 'Indigo denim jacket and matching jeans'], [4, 'Black blazer with ivory trousers'], [10, 'Red dress and a black handbag']],
    [[5, 'Trench jacket with tall black boots'], [11, 'Charcoal suit and white trainers'], [8, 'Ivory tank and black trousers']]
  ],
  pieces: [
    [[6, 'Burgundy leather jacket'], [7, 'Olive overshirt'], [2, 'Striped blue shirt']],
    [[3, 'Ivory trousers'], [5, 'Charcoal trousers'], [4, 'Blue jeans']],
    [[0, 'Ribbed tank'], [8, 'Black blazer'], [1, 'Black T-shirt']],
    [[10, 'Red shoulder bag'], [11, 'Gold hoops'], [9, 'White trainers']]
  ]
}
const controls = document.querySelector('.controls')
const modes = [...controls.querySelectorAll('[data-mode]')]
const count = controls.querySelector('.count')
const canvas = document.querySelector('.canvas')
const index = { looks: 0, pieces: 0 }
let mode = 'looks'
const digits = number => String(number).padStart(2, '0')
function render() {
  const set = index[mode]
  const views = sets[mode]
  modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)))
  const photos = views[set].map(([number, alt]) => {
    const item = new Image()
    item.src = 'site/' + mode.slice(0, -1) + number + '.webp'
    item.alt = alt
    return item
  })
  canvas.classList.toggle('pieces', mode === 'pieces')
  canvas.replaceChildren(...photos)
  const description = document.createElement('span')
  description.className = 'sr'
  description.textContent = (mode === 'looks' ? 'Looks' : 'Pieces') + ', set '
  const slash = document.createElement('span')
  slash.className = 'slash'
  slash.textContent = '/'
  count.replaceChildren(description, digits(set + 1), ' ', slash, ' ', digits(views.length))
}
function changeSet(step) {
  const length = sets[mode].length
  index[mode] = (index[mode] + step + length) % length
  render()
}
modes.forEach(button => button.addEventListener('click', () => {
  if (mode !== button.dataset.mode) {
    mode = button.dataset.mode
    render()
  }
}))
controls.querySelector('#previous').addEventListener('click', () => changeSet(-1))
controls.querySelector('#next').addEventListener('click', () => changeSet(1))
controls.hidden = false
