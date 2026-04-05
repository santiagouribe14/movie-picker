import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const STORAGE_KEY = 'anthropic_api_key'

export default function Settings() {
  const [apiKey, setApiKey] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) setApiKey(stored)
  }, [])

  function handleSave() {
    localStorage.setItem(STORAGE_KEY, apiKey)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
      <p className="text-muted-foreground mb-8">Manage your account and preferences.</p>

      {/* Warning banner */}
      <div className="mb-6 rounded-lg border border-yellow-400 bg-yellow-50 dark:bg-yellow-950/30 px-4 py-3 text-sm text-yellow-800 dark:text-yellow-300">
        <span className="font-semibold">Warning:</span> Your API key is stored in your browser only.
        Do not share your deployed app URL publicly.
      </div>

      <div className="rounded-lg border border-border bg-card p-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="api-key" className="text-sm font-medium text-foreground">
            Anthropic API Key
          </label>
          <Input
            id="api-key"
            type="password"
            placeholder="sk-ant-..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-4">
          <Button onClick={handleSave}>Save</Button>
          {saved && (
            <p className="text-sm text-green-600 dark:text-green-400 font-medium">
              API key saved successfully.
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
