import { urlFor } from "@/lib/image";

export default function ProgramCard({ program }: { program: any }) {
  const img = program?.mainImage ? urlFor(program.mainImage).width(800).height(600).url() : null;
  return (
    <article className="border rounded-2xl overflow-hidden hover:shadow-md transition">
      {img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt={program?.title ?? "Program"} className="w-full h-48 object-cover" />
      )}
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-2">{program?.title}</h3>
        {program?.excerpt && <p className="text-sm text-gray-600 mb-3">{program.excerpt}</p>}
        {program?.slug?.current && (
          <a className="text-brand underline text-sm" href={`/program/${program.slug.current}`}>
            Learn more
          </a>
        )}
      </div>
    </article>
  );
}
