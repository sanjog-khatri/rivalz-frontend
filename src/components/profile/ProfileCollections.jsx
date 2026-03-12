const collections = [
  {
    id: 1,
    title: "Minimal UI Inspo",
    cover: "/collections/collection1.jpg",
    count: 12,
  },
  {
    id: 2,
    title: "Dark Mode Battles",
    cover: "/collections/collection2.jpg",
    count: 8,
  },
];

export default function ProfileCollections() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {collections.map((col) => (
        <div
          key={col.id}
          className="relative rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800"
        >
          <img
            src={col.cover}
            alt={col.title}
            className="h-44 w-full object-cover"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

          {/* Text */}
          <div className="absolute bottom-3 left-3 text-white">
            <h3 className="text-sm font-semibold">{col.title}</h3>
            <p className="text-xs opacity-80">{col.count} items</p>
          </div>
        </div>
      ))}
    </div>
  );
}
