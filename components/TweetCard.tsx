interface Tweet {
  id: string
  content: string
  created_at: string
  profiles: { username: string }[] | { username: string } | null
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)

  if (diffSec < 60) return `${diffSec}秒前`
  if (diffMin < 60) return `${diffMin}分前`
  if (diffHour < 24) return `${diffHour}時間前`

  return date.toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' })
}

export default function TweetCard({ tweet }: { tweet: Tweet }) {
  const profile = Array.isArray(tweet.profiles) ? tweet.profiles[0] : tweet.profiles
  const username = profile?.username ?? '不明'
  const initial = username[0]?.toUpperCase() ?? '?'

  return (
    <article className="border-b border-gray-800 px-4 py-4 hover:bg-white/[0.03] transition-colors">
      <div className="flex gap-3">
        {/* アバター */}
        <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold flex-shrink-0">
          {initial}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-white font-bold text-sm">@{username}</span>
            <span className="text-gray-500 text-sm">·</span>
            <time className="text-gray-500 text-sm" dateTime={tweet.created_at}>
              {formatDate(tweet.created_at)}
            </time>
          </div>
          <p className="text-white mt-1 whitespace-pre-wrap break-words">
            {tweet.content}
          </p>
        </div>
      </div>
    </article>
  )
}
