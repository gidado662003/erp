"use client"
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
export function AppTile() {
    const router = useRouter();
    const { departmentName } = useParams();

  const handleClick = () => {
  
    //   router.push(app.href);
    
  };

  return (
    <button
      onClick={handleClick}
      className="text-left w-full bg-gray-50 border border-gray-200 rounded-lg p-4 hover:border-gray-300 active:scale-[0.98] transition-all duration-100"
    >
      {/* <p className="text-sm font-medium text-gray-900 mb-0.5">{app.name}</p>
      <p className="text-xs text-gray-400">{app.type}</p> */}
    </button>
  );
}
