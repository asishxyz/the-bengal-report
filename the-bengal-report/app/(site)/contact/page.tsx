export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-extrabold mb-4">Contact Us</h1>
      <p className="text-gray-500 mb-8">
        Have a story tip, press inquiry, or feedback? Reach out to the TBR newsroom.
      </p>
      <div className="bg-white rounded-2xl shadow-card p-6 space-y-3 text-sm">
        <p><strong>Newsroom:</strong> news@thebengalreport.com</p>
        <p><strong>Advertising:</strong> ads@thebengalreport.com</p>
        <p><strong>General inquiries:</strong> hello@thebengalreport.com</p>
      </div>
    </div>
  );
}
