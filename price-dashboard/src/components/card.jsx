export default function Card({ title, children }) {
  return (
    <div className="bg-white shadow-md  text-[#1a1a1a] rounded-lg p-6 mb-6 w-full">
      <h2 className="text-xl font-semibold mb-4 text-[#1a1a1a]">{title}</h2>
      {children}
    </div>
  );
}