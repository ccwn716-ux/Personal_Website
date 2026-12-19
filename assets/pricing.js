// Sample cost and rate indices only. The demo uses no customer data.
(() => {
  const get = id => document.getElementById('el-' + id)
  const offer = get('offer')
  const cost = get('cost')
  const rateIndex = 100
  const costIndex = 80
  const target = 15

  function render() {
    const discount = Number(offer.value)
    const change = Number(cost.value)
    const rate = rateIndex * (1 - discount / 100)
    const unitCost = costIndex * (1 + change / 100)
    const margin = 100 * (rate - unitCost) / rate
    const targetRate = unitCost / (1 - target / 100)
    const room = 100 * (1 - targetRate / rateIndex)

    // Round the discount down so the displayed offer still meets the target.
    const safeDiscount = Math.floor(room * 10 + 1e-8) / 10
    const delta = (Math.round(margin * 10) / 10) - target
    const distance = Math.abs(delta).toFixed(1)
    const unit = distance === '1.0' ? 'point' : 'points'
    const direction = delta > 0 ? 'above' : 'below'
    const discountLabel = discount + '%'
    const costLabel = (change > 0 ? '+' : '') + change + '%'

    get('discount-value').textContent = discountLabel
    get('cost-value').textContent = costLabel
    offer.setAttribute('aria-valuetext', discountLabel)
    cost.setAttribute('aria-valuetext', costLabel)
    get('margin').textContent = margin.toFixed(1) + '% operating margin'
    get('gap').textContent = delta === 0
      ? 'At the ' + target + '% target.'
      : distance + ' percentage ' + unit + ' ' + direction + ' the ' + target + '% target.'
    get('limit').textContent = safeDiscount < 0
      ? 'The base rate would need to rise by ' + (-safeDiscount).toFixed(1) + '% to meet the target.'
      : 'The maximum discount at the ' + target + '% target is ' + safeDiscount.toFixed(1) + '% (rounded down).'
  }

  offer.addEventListener('input', render)
  cost.addEventListener('input', render)
  render()
  get('example').hidden = false
})()
