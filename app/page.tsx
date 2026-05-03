import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import NavBar from '@/components/NavBar'
import TweetBox from '@/components/TweetBox'
import Timeline from '@/components/Timeline'

export default async function HomePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // プロフィール取得
  const { data: profile } = await supabase
    .from('profiles')
    .select('username')
    .eq('id', user.id)
    .single()

  // ツイート一覧取得（新しい順）
  const { data: tweets } = await supabase
    .from('tweets')
    .select('id, content, created_at, profiles(username)')
    .order('created_at', { ascending: false })
    .limit(100)

  return (
    <div className="min-h-screen bg-black">
      <NavBar username={profile?.username ?? user.email?.split('@')[0] ?? 'user'} />

      <main className="max-w-xl mx-auto">
        <TweetBox />
        <Timeline tweets={tweets ?? []} />
      </main>
    </div>
  )
}
