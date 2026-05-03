'use client'

import { useState, useTransition } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

const MAX_CHARS = 280

export default function TweetBox() {
  const router = useRouter()
  const [content, setContent] = useState('')
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')

  const remaining = MAX_CHARS - content.length
  const isOverLimit = remaining < 0
  const isEmpty = content.trim().length === 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isEmpty || isOverLimit) return
    setError('')

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { error: insertError } = await supabase
      .from('tweets')
      .insert({ content: content.trim(), user_id: user.id })

    if (insertError) {
      setError('投稿に失敗しました')
      return
    }

    setContent('')
    startTransition(() => {
      router.refresh()
    })
  }

  return (
    <div className="border-b border-gray-800 px-4 py-4">
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="いまどうしてる？"
          rows={3}
          className="w-full bg-transparent text-white placeholder-gray-500 text-xl resize-none focus:outline-none"
        />

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            {content.length > 0 && (
              <span className={`text-sm ${isOverLimit ? 'text-red-500' : remaining <= 20 ? 'text-yellow-500' : 'text-gray-500'}`}>
                {remaining}
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={isEmpty || isOverLimit || isPending}
            className="bg-blue-500 text-white font-bold px-5 py-2 rounded-full hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isPending ? '投稿中...' : 'ポスト'}
          </button>
        </div>
      </form>
    </div>
  )
}
