import App from "~/app";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Text Parallax" },
    { name: "description", content: "Text Parallax Using Framer Motion" },
  ];
}

export default function Home() {
  return <App />;
}
