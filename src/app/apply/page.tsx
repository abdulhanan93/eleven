import Navbar from "@/components/navbar";


export default function Apply() {
  return (
    <>
      <Navbar />
      <main className="max-w-xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Apply for Supervisor Role</h1>
        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold">Full Name</label>
            <input type="text" placeholder="Your Name" className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Father's Name</label>
            <input type="text" placeholder="Father's Name" className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Email</label>
            <input type="email" placeholder="you@example.com" className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Phone</label>
            <input type="tel" placeholder="1234567890" className="w-full p-2 border rounded" />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Submit Application
          </button>
        </form>
      </main>
    </>
  )
}
