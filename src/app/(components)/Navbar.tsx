import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-tertiary text-black p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="font-heading text-2xl">
          Rosewood Beauty
        </Link>
        <div>
          <Link href="/about" className="font-body mx-4">About</Link>
          <Link href="/services" className="font-body mx-4">Services</Link>
          <Link href="/contact" className="font-body mx-4">Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
