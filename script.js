document.getElementById('year').textContent = new Date().getFullYear()

const progressLine = document.getElementById('progressLine')
function updateProgress() {
  const h = document.documentElement
  const scrolled = h.scrollTop
  const height = h.scrollHeight - h.clientHeight
  const pct = height > 0 ? (scrolled / height) * 100 : 0
  progressLine.style.width = pct + '%'
}
window.addEventListener('scroll', updateProgress, { passive: true })
updateProgress()

const menuToggle = document.getElementById('menuToggle')
const navLinks = document.getElementById('navLinks')
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open')
  menuToggle.classList.toggle('open', isOpen)
  menuToggle.setAttribute('aria-expanded', String(isOpen))
})
document.querySelectorAll('[data-link]').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open')
    menuToggle.classList.remove('open')
    menuToggle.setAttribute('aria-expanded', 'false')
  })
})

const revealItems = document.querySelectorAll('.reveal')
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
)
revealItems.forEach(item => revealObserver.observe(item))

document.querySelectorAll('.gallery').forEach(gallery => {
  const track = gallery.querySelector('.gallery-track')
  const total = track.children.length
  if (total < 2) return

  const current = () => Math.round(track.scrollLeft / track.clientWidth)
  const addArrow = (modifier, label, symbol, step) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'gallery-arrow ' + modifier
    button.setAttribute('aria-label', label)
    button.textContent = symbol
    button.addEventListener('click', () => {
      track.scrollLeft = ((current() + step + total) % total) * track.clientWidth
    })
    gallery.append(button)
  }
  addArrow('gallery-prev', 'Imagem anterior', '‹', -1)
  addArrow('gallery-next', 'Próxima imagem', '›', 1)

  const dots = document.createElement('div')
  dots.className = 'gallery-dots'
  dots.setAttribute('aria-hidden', 'true')
  for (let i = 0; i < total; i++) dots.append(document.createElement('span'))
  gallery.append(dots)
  const updateDots = () => {
    const active = current()
    Array.from(dots.children).forEach((dot, i) => {
      dot.classList.toggle('active', i === active)
    })
  }
  track.addEventListener('scroll', updateDots, { passive: true })
  updateDots()
})

const sections = document.querySelectorAll('.section[id]')
const navAnchors = document.querySelectorAll('.nav-link')
const spyObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id')
        navAnchors.forEach(a => {
          a.classList.toggle('active-link', a.getAttribute('href') === '#' + id)
        })
      }
    })
  },
  { rootMargin: '-45% 0px -50% 0px' }
)
sections.forEach(section => spyObserver.observe(section))

const toast = document.getElementById('toast')
let toastTimer
document.querySelectorAll('.contact-card').forEach(card => {
  card.addEventListener('click', async () => {
    const value = card.dataset.copy
    try {
      await navigator.clipboard.writeText(value)
      showToast(value + ' copiado')
    } catch (err) {
      showToast('Não foi possível copiar')
    }
  })
})

function showToast(message) {
  clearTimeout(toastTimer)
  toast.textContent = message
  toast.classList.add('show')
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200)
}
