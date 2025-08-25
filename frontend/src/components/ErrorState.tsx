import { Button } from "@/components/ui/button";
import { Link } from "react-router";


export default function ErrorState(){
  return (
    <div className="h-screen text-3xl flex flex-col justify-center items-center gap-2">
      Something went wrong.
      <Button asChild>
        <Link to="/">Home</Link>
      </Button>
    </div>
  );
}