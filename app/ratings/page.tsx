import UserShowsList from '../watchlist/features/user_shows_list/UserShowsList'

export default function RatingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Ratings</h1>
        <p className="text-muted-foreground">
          Shows you've rated
        </p>
      </div>
      
      <UserShowsList filter="rated" />
    </div>
  )
}