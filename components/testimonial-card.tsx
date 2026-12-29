import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface TestimonialProps {
  testimonial: {
    quote: string;
    author: string;
    role: string;
    image: string;
  };
}

export default function TestimonialCard({ testimonial }: TestimonialProps) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current text-yellow-500" />
            ))}
        </div>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-muted-foreground">
          &quot;{testimonial.quote}&quot;
        </p>
      </CardContent>
      <CardFooter>
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage
              src={testimonial.image || "/placeholder.svg"}
              alt={testimonial.author}
            />
            <AvatarFallback>
              {testimonial.author
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{testimonial.author}</p>
            <p className="text-xs text-muted-foreground">{testimonial.role}</p>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
