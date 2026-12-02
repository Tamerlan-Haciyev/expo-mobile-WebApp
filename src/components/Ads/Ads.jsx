const ADS = [
  { id: 1, text: '🔥 Yeni endirim: 30%-ə qədər', href: 'https://example.com/1' },
  { id: 2, text: '📱 Mobil tətbiqi yüklə', href: 'https://example.com/2' },
  { id: 3, text: '🚚 Pulsuz çatdırılma', href: 'https://example.com/3' },
  { id: 4, text: '🎁 Hədiyyə kampaniyası', href: 'https://example.com/4' },
];

function AdGroup({ hidden = false }) {
  return (
    <div className="flex gap-4 pr-4" aria-hidden={hidden || undefined}>
      {ADS.map((ad) => (
        <a
          key={ad.id}
          href={ad.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={hidden ? -1 : undefined}
          className="flex-none whitespace-nowrap rounded-full bg-gray-800 px-[18px] py-2.5 text-[15px] text-white no-underline transition-colors hover:bg-blue-600"
        >
          {ad.text}
        </a>
      ))}
    </div>
  );
}

export default function AdMarquee() {
  return (
    <div className="group overflow-hidden bg-gray-900 py-3">
      <div
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused] motion-reduce:animate-none"
      >
        <AdGroup />
        <AdGroup hidden />
      </div>
    </div>
  );
}