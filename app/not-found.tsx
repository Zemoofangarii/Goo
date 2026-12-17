import { Link } from "@/i18n/routing";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <div className="display text-[10rem] leading-none text-gradient">404</div>
        <Link href="/" className="btn btn-primary mt-6">Goo →</Link>
      </div>
    </div>
  );
}
