import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Hello jee</h1>
      <Link href='/about'>About</Link>
      <Link href='/services'>Services</Link>
      <Link href='/test'>Test</Link>
      
    </div>
  );
}
