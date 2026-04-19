export function calculateBalances(expenses, settlements, members) {
  const net = {}
  members.forEach(m => (net[m.user_id] = 0))

  for (const expense of expenses) {
    net[expense.paid_by_id] = (net[expense.paid_by_id] || 0) + parseFloat(expense.amount)
    for (const split of expense.splits) {
      net[split.user_id] = (net[split.user_id] || 0) - parseFloat(split.amount)
    }
  }

  // Subtract already-settled amounts
  for (const s of settlements) {
    net[s.payer_id] = (net[s.payer_id] || 0) + parseFloat(s.amount)
    net[s.receiver_id] = (net[s.receiver_id] || 0) - parseFloat(s.amount)
  }

  // Greedy debt simplification
  const creditors = []
  const debtors = []

  for (const [uid, bal] of Object.entries(net)) {
    if (bal > 0.01) creditors.push({ uid, bal })
    else if (bal < -0.01) debtors.push({ uid, bal: -bal })
  }

  const debts = []
  let i = 0, j = 0

  while (i < creditors.length && j < debtors.length) {
    const pay = Math.min(creditors[i].bal, debtors[j].bal)
    debts.push({
      from: debtors[j].uid,
      to: creditors[i].uid,
      amount: parseFloat(pay.toFixed(2)),
    })
    creditors[i].bal -= pay
    debtors[j].bal -= pay
    if (creditors[i].bal < 0.01) i++
    if (debtors[j].bal < 0.01) j++
  }

  return debts
}