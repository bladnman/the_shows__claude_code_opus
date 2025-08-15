import UserShowsList from './features/user_shows_list/UserShowsList'

export default function WatchlistPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Watchlist</h1>
        <p className="text-muted-foreground">
          Shows you want to watch
        </p>
      </div>
      
      <UserShowsList filter="watchlist" />
    </div>
  )
}