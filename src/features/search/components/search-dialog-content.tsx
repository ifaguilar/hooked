import { Button } from "@/components/ui/button";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SearchPanel } from "@/features/search/components/search-panel";

type SearchDialogContentProps = {
  onSelect: () => void;
};

export function SearchDialogContent({ onSelect }: SearchDialogContentProps) {
  return (
    <DialogContent
      showCloseButton={false}
      className="top-4 translate-y-0 gap-3 p-4 sm:top-18 sm:max-w-lg"
    >
      <DialogHeader className="sr-only">
        <DialogTitle>Search</DialogTitle>
        <DialogDescription>
          Search for a movie, TV show or person
        </DialogDescription>
      </DialogHeader>
      <SearchPanel onSelect={onSelect} />
      <DialogClose
        render={<Button variant="outline" size="sm" />}
        className="justify-self-center not-focus-visible:sr-only"
      >
        Close search
      </DialogClose>
    </DialogContent>
  );
}
