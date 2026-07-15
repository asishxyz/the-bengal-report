export const metadata = { title: "Video" };

// Video content is embed-driven (YouTube/Vimeo IDs stored per article body via
// the rich text editor's embed support). This page lists a curated placeholder
// grid; wire it to a `videoUrl` field on Article if a dedicated video CMS
// section is needed beyond in-article embeds.
export default function VideoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-6">Video</h1>
      <p className="text-gray-400">
        Video content is coming soon. Embedded videos published within articles will
        also appear here automatically once the video feed is connected.
      </p>
    </div>
  );
}
