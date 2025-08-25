import { Button } from "@/components/ui/button"
import { Link } from "react-router"

export default function IndexPage() {

  return (
    <main className="h-screen flex flex-col items-center justify-center gap-2">
      <h1 className="text-3xl">Where's Waldo?</h1>
      <p>Can you find Waldo and make it to the scoreboard?</p>
      <Button asChild>
        <Link to="/scenes">Play Now!</Link>
      </Button>
    </main>
  )
}