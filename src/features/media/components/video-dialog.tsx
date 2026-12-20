import { XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import type { MediaVideo } from "@/features/media/types";

type VideoDialogProps = {
  video: MediaVideo | undefined;
  open: boolean;
  onClose: () => void;
};

export function VideoDialog({ video, open, onClose }: VideoDialogProps) {
  if (!video) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          onClose();
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="w-[min(94vw,70rem,calc((100svh-9rem)*16/9))] max-w-none gap-4 rounded-frame p-4 sm:max-w-none md:p-5"
      >
        <div className="flex items-center justify-between gap-4 pl-2">
          <DialogTitle className="line-clamp-2 text-lg leading-tight font-bold md:text-xl">
            {video.name}
          </DialogTitle>
          <DialogClose
            render={
              <Button variant="quiet" size="icon" aria-label="Close video">
                <XIcon />
              </Button>
            }
          />
        </div>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.key)}?autoplay=1`}
          title={video.name}
          allow="autoplay; encrypted-media; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
          allowFullScreen
          className="aspect-video w-full rounded-2xl bg-black"
        />
      </DialogContent>
    </Dialog>
  );
}
