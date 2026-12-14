const viewer = document.querySelector('.card-viewer')
const viewerImage = viewer.querySelector('img')
const sideLabel = viewer.querySelector('.viewer-side')
const sideButtons = Array.from(document.querySelectorAll('.view-card'))
const sides = sideButtons.map(button => {
  const figure = button.closest('figure')
  return {
    image: figure.querySelector('img'),
    label: figure.querySelector('figcaption span').textContent,
  }
})

let sideIndex = 0

function showSide(index) {
  sideIndex = index
  const side = sides[index]
  viewerImage.src = side.image.src
  viewerImage.alt = side.image.alt
  sideLabel.textContent = side.label
}

sideButtons.forEach((button, index) => {
  button.hidden = false
  button.addEventListener('click', () => {
    showSide(index)
    viewer.showModal()
  })
})

function flipCard() {
  showSide((sideIndex + 1) % sides.length)
}

viewer.querySelector('.flip-card').addEventListener('click', flipCard)
viewer.querySelector('.close-viewer').addEventListener('click', () => viewer.close())
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    flipCard()
  }
})
