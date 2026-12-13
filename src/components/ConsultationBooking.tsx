import { lazy, Suspense } from "react";
import { CalendarDays, ExternalLink, Loader2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const Cal = lazy(() => import("@calcom/embed-react"));
const bookingUrl = "https://cal.com/manejousselin.com/consultation";
const calLink = "manejousselin.com/consultation";
const copy = {
  fr: { title: "Réserver une consultation", description: "Choisissez le créneau qui vous convient.", loading: "Chargement du calendrier…", fallback: "Ouvrir sur Cal.com" },
  en: { title: "Book a consultation", description: "Choose a time that works for you.", loading: "Loading the calendar…", fallback: "Open on Cal.com" },
  de: { title: "Beratung buchen", description: "Wählen Sie einen passenden Termin.", loading: "Kalender wird geladen…", fallback: "Auf Cal.com öffnen" },
};

export function ConsultationBooking({ className }: { className?: string }) {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" className={className}>
          <CalendarDays size={16} aria-hidden="true" />
          {c.title}
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-5xl flex-col gap-3 overflow-hidden p-4 sm:p-6">
        <DialogHeader className="pr-6">
          <DialogTitle className="font-heading text-xl sm:text-2xl font-light">{c.title}</DialogTitle>
          <DialogDescription className="font-body">{c.description}</DialogDescription>
        </DialogHeader>
        <div className="h-[min(70dvh,720px)] min-h-0 overflow-auto rounded-md bg-background">
          <Suspense fallback={<p role="status" className="flex items-center justify-center gap-2 py-16 font-body text-sm text-muted-foreground"><Loader2 size={18} className="animate-spin" aria-hidden="true" />{c.loading}</p>}>
            <Cal calLink={calLink} style={{ width: "100%", height: "100%", overflow: "auto" }} />
          </Suspense>
        </div>
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex self-center items-center gap-2 font-body text-xs text-primary underline underline-offset-4">
          {c.fallback}<ExternalLink size={12} aria-hidden="true" />
        </a>
      </DialogContent>
    </Dialog>
  );
}