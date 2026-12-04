import { Copy } from "../components/language";
import type { Metadata } from "next";
import { PageHeading, ShapeDirectory } from "../components/editorial";
import { ShapeQuiz } from "../components/shape-quiz";

export const metadata: Metadata = { title: "搵適合你嘅髮型" };

export default function Discover() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading description="Explore cuts, lengths and fringes that frame your features."><Copy text="Find your style" /></PageHeading>
      <div className="frame discover-page-content">
        <ShapeQuiz />
        <ShapeDirectory />
      </div>
    </main>
  );
}
