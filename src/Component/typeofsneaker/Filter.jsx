export default function Filter({ image, test, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center cursor-pointer group"
    >
      <img
        src={image}
        alt={test}
        className="w-20 h-20 rounded-full object-cover transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
      />

      <h6 className="mt-2 text-sm font-medium transition-colors duration-300 group-hover:text-red-500">
        {test}
      </h6>
    </div>
  );
}