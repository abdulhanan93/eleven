'use client'

import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="bg-blue-800 text-white p-4 flex gap-6">
      <Link href="/" className="hover:underline">Home</Link>
      <Link href="/about" className="hover:underline">About</Link>
      <Link href="/contact" className="hover:underline">Contact</Link>
    </nav>
  )
}

export default Navbar
