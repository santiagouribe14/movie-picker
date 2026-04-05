/**
 * Reads the Anthropic API key from localStorage.
 * @returns {string|null}
 */
export function getApiKey() {
  return localStorage.getItem('anthropic_api_key')
}

/**
 * Sends a prompt to the Anthropic API via a server-side proxy.
 * Direct browser calls to the Anthropic API are not supported due to CORS
 * and key exposure. Route requests through your own backend or an edge function.
 *
 * @param {string} prompt - The user prompt to send
 * @param {object} [options] - Optional overrides (model, max_tokens, system)
 * @returns {Promise<string>} - The assistant's text response
 */
export async function askClaude(prompt, options = {}) {
  const { model = 'claude-sonnet-4-6', max_tokens = 1024, system } = options

  const body = {
    model,
    max_tokens,
    messages: [{ role: 'user', content: prompt }],
    ...(system && { system }),
  }

  const response = await fetch('/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Claude API error ${response.status}: ${error}`)
  }

  const data = await response.json()
  return data.content?.[0]?.text ?? ''
}
