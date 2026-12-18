const board = document.querySelector('#board')
const turn = document.querySelector('#turn')
const names = { X: document.querySelector('#PlayerX'), O: document.querySelector('#PlayerO') }
const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]
let current
let finished
function playerName() {
  return names[current].value.trim() || current
}
function announce() {
  if (!finished) turn.textContent = playerName() + ' ist am Zug'
}
function startRound() {
  current = 'X'
  finished = false
  board.replaceChildren()
  announce()
  for (let i = 0; i < 9; i++) {
    const square = document.createElement('button')
    square.setAttribute('aria-label', 'Feld ' + (i + 1))
    square.onclick = () => {
      if (finished || square.textContent) return
      square.textContent = current
      square.className = current
      square.setAttribute('aria-label', 'Feld ' + (i + 1) + ', ' + current)
      const win = lines.find((line) => line.every((n) => board.children[n].textContent === current))
      if (win) {
        win.forEach((n) => board.children[n].classList.add('win'))
        turn.textContent = playerName() + ' gewinnt!'
        finished = true
      } else if (!board.querySelector(':empty')) {
        turn.textContent = 'Unentschieden!'
        finished = true
      } else {
        current = current === 'X' ? 'O' : 'X'
        announce()
      }
    }
    board.append(square)
  }
}
names.X.oninput = names.O.oninput = announce
document.querySelector('#restart').onclick = startRound
startRound()
