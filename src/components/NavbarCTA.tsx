import Link from 'next/link';

export default function NavbarCTA() {
  return (
    <Link
      href="/become-a-member"
      className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 text-sm font-medium transition-colors"
    >
      Become a Member
    </Link>
  );
}
