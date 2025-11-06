import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PortfolioModalProps {
  project: {
    title: string;
    category: string;
    description: string;
    tags: string[];
    image: string;
    longDescription: string;
    client: string;
    duration: string;
    results: string[];
    liveUrl?: string;
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PortfolioModal = ({ project, open, onOpenChange }: PortfolioModalProps) => {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-base">
            <Badge className="mt-2">{project.category}</Badge>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-64 object-cover rounded-lg"
          />

          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <User className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Client:</span>
              <span className="font-medium">{project.client}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Duration:</span>
              <span className="font-medium">{project.duration}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Project Overview</h3>
            <p className="text-muted-foreground">{project.longDescription}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <Badge key={idx} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Key Results</h3>
            <ul className="space-y-2">
              {project.results.map((result, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span className="text-muted-foreground">{result}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.liveUrl && (
            <Button asChild className="w-full">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                View Live Project <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PortfolioModal;
