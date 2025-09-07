// import { useQuery } from "@tanstack/react-query";


// export default function CurrentPlayers() {
//   const { data: lotteryData, isLoading } = useQuery({
//     queryKey: ["/api/lottery/current"],
//     refetchInterval: 15000, // Update every 15 seconds
//   });

//   if (isLoading) {
//     return (
//       <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
//         <h3 className="text-xl font-bold mb-4 flex items-center">
//           <i className="fas fa-users text-green-400 mr-3"></i>
//           Current Players
//         </h3>
//         <div className="space-y-3 max-h-64 overflow-y-auto">
//           {[...Array(5)].map((_, i) => (
//             <div key={i} className="animate-pulse">
//               <div className="flex items-center justify-between p-3 bg-[hsl(222,84%,3%)] border border-[hsl(215,27%,32%)] rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
//                   <div className="h-4 bg-gray-600 rounded w-24"></div>
//                 </div>
//                 <div className="h-3 bg-gray-600 rounded w-12"></div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   const players = lotteryData?.players || [];
//   const displayPlayers = players.slice(0, 10); // Show first 10 players
//   const remainingCount = Math.max(0, (lotteryData?.playerCount || 0) - 10);

//   const getInitials = (address: string) => {
//     return address.slice(2, 3).toUpperCase();
//   };

//   const getColorClass = (index: number) => {
//     const colors = [
//       "bg-[hsl(263,70%,66%)]",
//       "bg-[hsl(188,94%,43%)]",
//       "bg-green-400",
//       "bg-amber-400",
//       "bg-red-400",
//       "bg-indigo-400",
//       "bg-pink-400",
//       "bg-teal-400",
//     ];
//     return colors[index % colors.length];
//   };

//   return (
//     <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
//       <h3 className="text-xl font-bold mb-4 flex items-center">
//         <i className="fas fa-users text-green-400 mr-3"></i>
//         Current Players
//       </h3>
      
//       <div className="space-y-3 max-h-64 overflow-y-auto">
//         {displayPlayers.map((player: any, index: number) => (
//           <div key={player.id} className="flex items-center justify-between p-3 bg-[hsl(222,84%,3%)] border border-[hsl(215,27%,32%)] rounded-lg">
//             <div className="flex items-center space-x-3">
//               <div className={`w-8 h-8 ${getColorClass(index)} rounded-full flex items-center justify-center`}>
//                 <span className="text-xs font-bold text-white">
//                   {getInitials(player.address)}
//                 </span>
//               </div>
//               <span className="font-mono text-sm">
//                 {player.address.slice(0, 6)}...{player.address.slice(-4)}
//               </span>
//             </div>
//             <span className="text-xs text-gray-400">
//               {player.entryCount} {player.entryCount === 1 ? 'entry' : 'entries'}
//             </span>
//           </div>
//         ))}

//         {remainingCount > 0 && (
//           <div className="text-center py-2">
//             <span className="text-gray-400 text-sm">
//               ... and {remainingCount} more players
//             </span>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import { useQuery } from "@tanstack/react-query";
import React from "react";

interface Player {
  id: string;
  address: string;
  entryCount: number;
}

interface LotteryData {
  players: Player[];
  playerCount: number;
}

async function fetchCurrentPlayers(): Promise<LotteryData> {
  const res = await fetch("/api/lottery/current");
  if (!res.ok) {
    throw new Error("Failed to fetch current players");
  }
  return res.json();
}

export default function CurrentPlayers() {
  const { data, isLoading, error } = useQuery<LotteryData>({
    queryKey: ["current-players"],
    queryFn: fetchCurrentPlayers,
    refetchInterval: 15000, // refresh every 15 sec
  });

  if (isLoading) {
    return (
      <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center">
          <i className="fas fa-users text-green-400 mr-3"></i>
          Current Players
        </h3>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-center justify-between p-3 bg-[hsl(222,84%,3%)] border border-[hsl(215,27%,32%)] rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                  <div className="h-4 bg-gray-600 rounded w-24"></div>
                </div>
                <div className="h-3 bg-gray-600 rounded w-12"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900 border border-red-700 text-red-200 p-4 rounded-xl">
        <p>Failed to load players. Please try again later.</p>
      </div>
    );
  }

  const players = data?.players || [];
  const displayPlayers = players.slice(0, 10);
  const remainingCount = Math.max(0, (data?.playerCount || 0) - 10);

  const getInitials = (address: string) => address.slice(2, 3).toUpperCase();

  const getColorClass = (index: number) => {
    const colors = [
      "bg-[hsl(263,70%,66%)]",
      "bg-[hsl(188,94%,43%)]",
      "bg-green-400",
      "bg-amber-400",
      "bg-red-400",
      "bg-indigo-400",
      "bg-pink-400",
      "bg-teal-400",
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center">
        <i className="fas fa-users text-green-400 mr-3"></i>
        Current Players
      </h3>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {displayPlayers.map((player, index) => (
          <div
            key={player.id}
            className="flex items-center justify-between p-3 bg-[hsl(222,84%,3%)] border border-[hsl(215,27%,32%)] rounded-lg"
          >
            <div className="flex items-center space-x-3">
              <div
                className={`w-8 h-8 ${getColorClass(index)} rounded-full flex items-center justify-center`}
              >
                <span className="text-xs font-bold text-white">
                  {getInitials(player.address)}
                </span>
              </div>
              <span className="font-mono text-sm">
                {player.address.slice(0, 6)}...{player.address.slice(-4)}
              </span>
            </div>
            <span className="text-xs text-gray-400">
              {player.entryCount} {player.entryCount === 1 ? "entry" : "entries"}
            </span>
          </div>
        ))}

        {remainingCount > 0 && (
          <div className="text-center py-2">
            <span className="text-gray-400 text-sm">
              ... and {remainingCount} more players
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
