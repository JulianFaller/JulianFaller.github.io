const form = document.querySelector('#converter')
const from = document.querySelector('#fromCurrency')
const to = document.querySelector('#toCurrency')
const result = document.querySelector('#result')
const amount = document.querySelector('#amount')
const examples = {
  USD: { EUR: 0.85, CHF: 0.92 },
  EUR: { USD: 1.18, CHF: 1.08 },
  CHF: { USD: 1.09, EUR: 0.93 },
}
let request
function resetResult() {
  request?.abort()
  result.textContent = ''
}
form.oninput = resetResult
document.querySelector('#swap').onclick = () => {
  const previous = from.value
  from.value = to.value
  to.value = previous
  resetResult()
}
form.onsubmit = async (event) => {
  event.preventDefault()
  resetResult()
  const a = from.value,
    b = to.value
  if (a === b) {
    result.textContent = 'Bitte zwei verschiedene Währungen auswählen.'
    return
  }
  request = new AbortController()
  const signal = request.signal
  result.textContent = 'Kurs wird geladen …'
  let rate,
    example = false
  try {
    const response = await fetch('/convert?from=' + a + '&to=' + b, { signal })
    if (!response.ok) throw new Error()
    rate = Number((await response.json()).conversion_rate)
    if (!Number.isFinite(rate) || rate <= 0) throw new Error()
  } catch {
    rate = examples[a][b]
    example = true
  }
  if (signal.aborted) return
  const total = (amount.valueAsNumber * rate).toLocaleString('de-DE', {
    style: 'currency',
    currency: b,
  })
  result.textContent = example ? 'Nur Beispielkurs (offline) · ' + total : total
}
