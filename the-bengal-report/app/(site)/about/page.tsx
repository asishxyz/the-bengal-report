export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 prose prose-lg dark:prose-invert">
      <h1>About The Bengal Report</h1>
      <p>
        The Bengal Report (TBR) is an independent digital news organization committed to
        delivering fast, accurate and in-depth journalism. Our mission is captured in three
        words: Truth, Perspective, Impact.
      </p>
      <p>
        We cover national and international affairs, politics, business, technology, sports,
        entertainment, health and education with a commitment to editorial integrity and
        balanced reporting.
      </p>
      <h2>Our Values</h2>
      <ul>
        <li>Accuracy before speed</li>
        <li>Transparent sourcing</li>
        <li>Editorial independence</li>
        <li>Respect for our readers' time and trust</li>
      </ul>
    </div>
  );
}
