import { useState } from "react";
import usePlayNavigate from "@/hooks/usePlayNavigate";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface VictoryModalProps {
  sceneId: number,
  savePlayerName: (username: string) => void
}

export default function VictoryModal({ sceneId, savePlayerName }: VictoryModalProps){
  const [ open, setOpen ] = useState(true);
  const [ username, setUsername ] = useState("");
  const { goToLeaderboards } = usePlayNavigate(sceneId);

  async function onSubmit(){
    await savePlayerName(username);
    setOpen(false);
    goToLeaderboards();
  }

  return (
    <Dialog open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>You Won!</DialogTitle>
          <DialogDescription>
            Add your name here and have it displayed on the global leaderboards.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <DialogFooter>
          <Button 
            onClick={onSubmit}
          >
            Submit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}