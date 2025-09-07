import { useQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";

export default function RecentWinners() {
  const { data: winners, isLoading } = useQuery({
    queryKey: ["/api/lottery/winners"],
    refetchInterval: 60000, // Update every minute
  });

  if (isLoading) {
    return (
      <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-8">
        <h3 className="text-2xl font-bold mb-6 flex items-center">
          <i className="fas fa-trophy text-amber-400 mr-3"></i>
          Recent Winners
        </h3>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-center justify-between p-4 bg-[hsl(222,84%,3%)] border border-[hsl(215,27%,32%)] rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-600 rounded-full"></div>
                  <div>
                    <div className="h-4 bg-gray-600 rounded w-32 mb-2"></div>
                    <div className="h-3 bg-gray-600 rounded w-16"></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="h-4 bg-gray-600 rounded w-20 mb-2"></div>
                  <div className="h-3 bg-gray-600 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-8">
      <h3 className="text-2xl font-bold mb-6 flex items-center">
        <i className="fas fa-trophy text-amber-400 mr-3"></i>
        Recent Winners
      </h3>
      
      <div className="space-y-4">
        {winners?.map((winner: any) => (
          <div key={winner.id} className="flex items-center justify-between p-4 bg-[hsl(222,84%,3%)] border border-[hsl(215,27%,32%)] rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                <i className="fas fa-crown text-white text-sm"></i>
              </div>
              <div>
                <p className="font-mono text-sm text-white">
                  {winner.address.slice(0, 6)}...{winner.address.slice(-4)}
                </p>
                <p className="text-xs text-gray-400">
                  {formatDistanceToNow(new Date(winner.createdAt), { addSuffix: true })}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[hsl(188,94%,43%)] font-bold">{winner.prizeAmount} ETH</p>
              <p className="text-xs text-gray-400">Round #{winner.roundNumber}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
