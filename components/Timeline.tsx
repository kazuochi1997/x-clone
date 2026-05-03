import TweetCard from './TweetCard'

interface Tweet {
  id: string
  content: string
  created_at: string
  profiles: { username: string }[] | { username: string } | null
}

export default function Timeline({ tweets }: { tweets: Tweet[] }) {
  if (tweets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center px-4">
        <p className="text-gray-500 text-xl font-bold">まだ投稿がありません</p>
        <p className="text-gray-600 text-sm mt-2">最初のポストをしてみましょう！</p>
      </div>
    )
  }

  return (
    <div>
      {tweets.map((tweet) => (
        <TweetCard key={tweet.id} tweet={tweet} />
      ))}
    </div>
  )
}
