import UserShowsList from '../watchlist/features/user_shows_list/UserShowsList'

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Watch History</h1>
        <p className="text-muted-foreground">
          Shows you've watched
        </p>
      </div>
      
      <UserShowsList filter="watched" />
    </div>
  )
}