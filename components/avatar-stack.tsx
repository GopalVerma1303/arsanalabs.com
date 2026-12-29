import { AvatarCircles } from "@/components/ui/avatar-circles";

const people = [
  {
    name: "Gaurav Bhadauria",
    role: "Founder & CEO",
    company: "Engineer Codewala",
    imageUrl: "/avatars/1.png",
  },
  {
    name: "Aniket Chaudhary",
    role: "Software Engineer",
    company: "Paytm",
    imageUrl: "/avatars/2.png",
  },
  {
    name: "Shreyansh Gupta",
    role: "Founder & CEO",
    company: "Crowlit",
    imageUrl: "/avatars/3.png",
  },
  {
    name: "Udayveer Singh",
    role: "Founder & CEO",
    company: "Gane Solutions",
    imageUrl: "/avatars/4.png",
  },
  {
    name: "Vaibhav Kansal",
    role: "Founder & CEO",
    company: "Platy Studio",
    imageUrl: "/avatars/5.png",
  },
  {
    name: "Nikhil Sharma",
    role: "Associate",
    company: "Bain & Company",
    imageUrl: "/avatars/6.png",
  },
];

export function AvatarCirclesDemo() {
  return <AvatarCircles numPeople={27} people={people} />;
}
