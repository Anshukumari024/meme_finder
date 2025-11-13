function EmojiCard({ emoji, name, keywords }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center hover:scale-105 transition-transform duration-200">
      <div className="text-4xl">{emoji}</div>
      <p className="font-semibold text-gray-700 mt-2">{name}</p>
      <p className="text-gray-500 text-sm text-center mt-1 truncate">
        {keywords}
      </p>
    </div>
  );
}

export default EmojiCard;
