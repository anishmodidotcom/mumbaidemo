import { STUDIO_NAME } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-container flex-col gap-1 px-6 py-8 text-sm text-muted">
        <p>Prototype built by {STUDIO_NAME}.</p>
        <p>
          <a
            href="https://anishmodi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            anishmodi.com
          </a>{" "}
          |{" "}
          <a
            href="https://deeperdesigns.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            deeperdesigns.in
          </a>
        </p>
      </div>
    </footer>
  );
}
