module.exports = async function notifyGuardian(guardian) {
  // simulate network delay
  await new Promise((r) => setTimeout(r, 300))

  // 80% success rate
  const success = Math.random() > 0.2

  return success ? "sent" : "failed"
}
