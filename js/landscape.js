// The scene is drawn at a fixed pixel resolution and scaled by CSS.
function drawLandscape(mode) {
  const ctx = document.querySelector('#landscape').getContext('2d')
  const night = mode === 'Nacht'
  const day = mode === 'Tag'
  let seed = 954
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h))
  }
  function gradient(y, h, colors) {
    const g = ctx.createLinearGradient(0, y, 0, y + h)
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
    rect(0, y, 640, h, g)
  }
  const sky = night
    ? ['#070b24', '#1b2351', '#4d529c', '#b487ca']
    : day
      ? ['#163660', '#387dc1', '#6cd2f2', '#fff2c6']
      : ['#11132f', '#493878', '#be6087', '#ff9368', '#ffdb83']
  gradient(0, 195, sky)
  const light = night ? '#e5faff' : '#fff3b1'
  for (let i = 0; i < 320; i++) {
    const x = rand() * 640,
      y = rand() * 130
    ctx.globalAlpha = rand() * (day ? 0.14 : 0.88)
    rect(x, y, 1, 1, 'white')
    if (i % 22 === 0) {
      rect(x - 1, y, 3, 1, light)
      rect(x, y - 1, 1, 3, light)
    }
  }
  ctx.globalAlpha = 1
  const glow = ctx.createRadialGradient(434, 135, 20, 434, 135, 128)
  glow.addColorStop(0, night ? '#a1caff88' : '#ffce658f')
  glow.addColorStop(1, 'transparent')
  rect(0, 0, 640, 195, glow)
  for (let y = -25; y <= 25; y++) {
    const r = Math.round(Math.sqrt(650 - y * y))
    rect(434 - r, 135 + y, 2 * r + 1, 1, light)
  }
  // Wind-stretched clouds with sunlit lower edges
  for (let i = 0; i < 46; i++) {
    const x = rand() * 660,
      y = 50 + rand() * 103,
      width = 8 + rand() * 70
    if (Math.abs(x - 434) < width * 0.6 + 20 && y < 146) continue
    for (let j = 0; j < 12; j++) {
      const dx = rand() - 0.5,
        h = 1 + rand() * 10 * (1 - 2 * Math.abs(dx))
      rect(
        x + dx * width,
        y - h,
        width * 0.32,
        h,
        night ? '#443e8088' : day ? '#ffffff66' : '#fd92a03b',
      )
    }
    rect(x - width * 0.46, y, width, 1, night ? '#afa6fa66' : day ? '#ffffffaa' : '#ffc083bb')
    rect(x - width * 0.7, y + 3, width * 0.44, 1, '#ffffff55')
  }
  const palette = night
    ? ['#59508f', '#393775', '#232751', '#141938', '#090e23']
    : day
      ? ['#65a8cd', '#4587ae', '#24587b', '#143956', '#0a1c31']
      : ['#bf637b', '#904c74', '#53386b', '#292650', '#10142f']
  function pine(x, y, h, color) {
    rect(x, y - h, 1, h, color)
    for (let j = 2; j < h * 0.92; j++) {
      const w = j * (0.09 + 0.085 * rand()) * (0.7 + ((j % Math.ceil(h / 6)) / h) * 2)
      rect(x - w, y - h + j, w * 2, 1, color)
    }
  }
  function ridge(points, layer, trees = 0) {
    let noise = 0,
      k = 1
    for (let x = 0; x < 640; x++) {
      if (x > points[k][0]) k++
      const [a, b] = points[k - 1],
        [c, d] = points[k]
      noise = noise * 0.87 + rand() * 2.5 - 1.25
      const y = Math.floor(b + ((d - b) * (x - a)) / (c - a) + noise)
      rect(x, y, 1, 280 - y, palette[layer])
      if (trees && rand() < 0.52) pine(x, y + 2, 3 + rand() * trees, palette[layer])
      if (layer < 2 && (d - b) * (x - 434) > 0) {
        rect(
          x,
          y,
          1,
          (y - 105) * 0.22 * rand() + 2,
          night ? '#ada9ec66' : day ? '#ddfaff99' : '#ffad8299',
        )
      }
    }
  }
  ridge(
    [
      [0, 117],
      [300, 143],
      [338, 115],
      [356, 137],
      [368, 130],
      [405, 161],
      [447, 169],
      [495, 123],
      [514, 135],
      [548, 99],
      [640, 147],
    ],
    0,
  )
  ridge(
    [
      [0, 100],
      [290, 121],
      [363, 165],
      [389, 155],
      [433, 178],
      [469, 163],
      [493, 169],
      [578, 106],
      [640, 145],
    ],
    1,
  )
  ridge(
    [
      [0, 145],
      [310, 149],
      [404, 182],
      [442, 188],
      [512, 166],
      [640, 118],
    ],
    2,
    6,
  )
  gradient(
    188,
    92,
    night
      ? ['#8984cc', '#2b3265', '#101835']
      : day
        ? ['#ace9ed', '#3578a2', '#14243d']
        : ['#ffb579', '#ce667d', '#524074', '#191734'],
  )
  for (let i = 0; i < 900; i++) {
    const y = rand() * 86,
      x = 434 + (rand() - 0.5) * (45 + y * 2)
    rect(
      x,
      188 + y,
      rand() * 13 + 1,
      1,
      Math.abs(x - 434) < rand() * 32 ? light + 'ba' : '#28134930',
    )
  }
  // Near shores frame the water.
  ridge(
    [
      [0, 143],
      [271, 158],
      [361, 195],
      [402, 201],
      [432, 284],
      [445, 287],
      [473, 198],
      [552, 173],
      [640, 126],
    ],
    3,
    11,
  )
  ridge(
    [
      [0, 128],
      [230, 164],
      [350, 216],
      [381, 223],
      [395, 294],
      [449, 300],
      [468, 223],
      [540, 202],
      [640, 162],
    ],
    4,
    17,
  )
  for (let i = 0; i < 55; i++) {
    const x = rand() * 338
    pine(x, 170 + x * 0.24, 20 + rand() * 74, '#090e22')
  }
  for (const [x, h] of [
    [592, 98],
    [569, 62],
    [611, 126],
    [633, 151],
    [491, 45],
    [479, 39],
    [462, 30],
  ]) {
    pine(x, 228, h, '#090d21')
  }
  // Timber cabin, chimney, warm windows and roof tiles
  rect(551, 155, 6, 20, '#251934')
  for (let j = 0; j < 18; j++)
    rect(551 + j * 0.8 + Math.sin(j * 0.5) * 3, 153 - j * 2, 5 + j * 0.35, 2, '#efe0fa44')
  rect(505, 182, 57, 31, '#211731')
  for (let j = 0; j < 22; j++) {
    rect(520 - j, 162 + j, 31 + j * 1.65, 1, j % 4 ? '#46243e' : '#673046')
    rect(520 - j, 162 + j, j * 2, 1, '#311c36')
    rect(519 - j, 162 + j, 3, 1, '#ffb05e')
    rect(522 - j, 162 + j, 30, 1 * (j === 0), '#e37b54')
  }
  for (const x of [510, 523, 546]) {
    rect(x - 2, 188, 11, 13, '#110e21')
    rect(x, 190, 7, 9, '#ffae43')
    rect(x + 3, 190, 1, 9, '#6d3543')
    rect(x, 194, 7, 1, '#6d3543')
    const g = ctx.createRadialGradient(x + 3, 194, 1, x + 3, 194, 16)
    g.addColorStop(0, '#ff913c66')
    g.addColorStop(1, 'transparent')
    rect(x - 13, 178, 32, 32, g)
  }
  rect(518, 176, 5, 5, '#ffbd62')
  ridge(
    [
      [0, 200],
      [310, 230],
      [400, 295],
      [440, 273],
      [495, 207],
      [556, 206],
      [640, 180],
    ],
    4,
  )
  for (let i = 0; i < 90; i++) {
    const x = 450 + rand() * 190
    pine(x, 265, rand() * 52, '#080d20')
  }
  for (const [x, h] of [
    [578, 104],
    [604, 153],
    [630, 203],
    [321, 66],
    [290, 113],
    [349, 47],
  ])
    pine(x, 266, h, '#080d20')
  for (const [x, y] of [
    [373, 99],
    [386, 92],
    [391, 103],
    [465, 116],
    [361, 94],
  ]) {
    for (let j = -4; j <= 4; j++)
      rect(x + j, y - Math.round(Math.sqrt(Math.abs(j))), 1, 1, '#201934')
  }
}
drawLandscape('Abend')
