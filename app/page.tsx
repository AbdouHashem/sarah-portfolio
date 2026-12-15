import Link from "next/link";
import HeroCanvas from "./hero-canvas";
import { projects } from "@/data/projects";
import { about } from "@/data/content";
import {
  ChapterDivider,
  ProjectFeature,
  ProjectGallery,
  AssetFrame,
  MetricStrip,
  ExpertiseSection,
} from "./ui";
export default function Home() {
  return (
    <>
      <section className="wrap hero gridline">
        <div>
          <h1>
            <span>Sarah’s</span> <span>Design</span>
            <br />
            <em>Portfolio</em>
          </h1>
          <p>Senior UI/UX Designer &amp; Design Systems Expert</p>
          <p>Selected UI/UX work from 55+ projects over 5+ years.</p>
          <a className="cta" href="#selected">
            Explore selected work ↓
          </a>
        </div>
        <div className="portrait">
          <AssetFrame id="sarah/portrait" />
        </div>
        <HeroCanvas />
      </section>
      <div className="wrap">
        <MetricStrip />
      </div>
      <ChapterDivider work />
      <section className="wrap blockspace" id="cases">
        <h2>Case studies</h2>
        {projects.slice(0, 4).map((p, i) => (
          <ProjectFeature key={p.slug} p={p} index={i} />
        ))}
      </section>
      <section className="wrap blockspace" id="gallery">
        <h2>Design projects</h2>
        <ProjectGallery list={[4, 5, 7, 8].map((i) => projects[i])} />
        <Link className="cta" href="/work#design">
          All nine design projects ↗
        </Link>
      </section>
      <ChapterDivider />
      <div className="wrap blockspace">
        <ExpertiseSection />
      </div>
      <section className="wrap blockspace split">
        <h2>About Sarah</h2>
        <div>
          <p>{about}</p>
          <Link className="cta" href="/about">
            Full story ↗
          </Link>
        </div>
      </section>
    </>
  );
}
