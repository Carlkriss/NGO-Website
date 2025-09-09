export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-10 text-sm text-gray-600 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} FissieE J Helping Hands Foundation. All rights reserved.</p>
        <p>
          Built with <a className="underline" href="https://nextjs.org">Next.js</a> &nbsp;and&nbsp;
          <a className="underline" href="https://www.sanity.io">Sanity</a>.
        </p>
      </div>
    </footer>
  );
}
