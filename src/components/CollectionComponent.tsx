import type { Collection } from "../types/collection";

export default function CollectionComponent({
  collection,
}: {
  collection: Collection;
}) {
  return (
    <div className="flex md:items-start items-center flex-col">
      <div className="text-xl text-fg-red font-bold">{collection.name}</div>
      {collection.links.map((link) => (
        <a
          href={link.link}
          className="text-xl text-muted hover:text-foreground hover:font-bold transition-colors"
        >
          {link.name}
        </a>
      ))}
    </div>
  );
}
