
import Navbar from '@/components/navbar'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="p-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Job Opening: Office Supervisor</h1>
        <Image
          src="/patch.jfif"
          alt="Office"
          width={500}
          height={300}
          className="mx-auto rounded mb-4"
        />
        <p className="mb-6">Join our team as a supervisor in a dynamic office environment.</p>
        <Link href="/apply">
          <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            Apply Now
          </button>
        </Link>
      </main>
    </>
  )
}
