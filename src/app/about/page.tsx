
import Navbar from '@/components/navbar'
import Image from 'next/image'

export default function About() {
  return (
    <>
      <Navbar />
      <main className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">About Our Office</h1>
        <Image
          src="/office.jfif"
          alt="Office"
          width={400}
          height={250}
          className="mx-auto mb-4 rounded"
        />
        <p>We are a leading firm offering great career opportunities and a collaborative environment.</p>
      </main>
    </>
  )
}
