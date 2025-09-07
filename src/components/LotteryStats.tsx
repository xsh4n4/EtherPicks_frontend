import { useQuery } from "@tanstack/react-query";

type LotteryData = {
  round: {
    prizePool: string;
  };
  playerCount: number;
};

export default function LotteryStats() {
  const { data: lotteryData } = useQuery<LotteryData>({
    queryKey: ["/api/lottery/current"],
    queryFn: async () => {
      const res = await fetch("/api/lottery/current");
      if (!res.ok) throw new Error("Failed to fetch lottery data");
      return res.json();
    },
    refetchInterval: 30000,
  });

  const prizePool = lotteryData?.round?.prizePool || "12.45";
  const playerCount = lotteryData?.playerCount || 247;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
      <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">Prize Pool</p>
            <p className="text-3xl font-bold text-[hsl(188,94%,43%)]">{prizePool} ETH</p>
          </div>
          <div className="w-12 h-12 bg-[hsl(188,94%,43%)]/20 rounded-lg flex items-center justify-center">
            <i className="fas fa-coins text-[hsl(188,94%,43%)] text-xl"></i>
          </div>
        </div>
      </div>

      <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">Total Players</p>
            <p className="text-3xl font-bold text-green-400">{playerCount}</p>
          </div>
          <div className="w-12 h-12 bg-green-400/20 rounded-lg flex items-center justify-center">
            <i className="fas fa-users text-green-400 text-xl"></i>
          </div>
        </div>
      </div>

      <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">Entry Fee</p>
            <p className="text-3xl font-bold text-white">0.05 ETH</p>
          </div>
          <div className="w-12 h-12 bg-[hsl(263,70%,66%)]/20 rounded-lg flex items-center justify-center">
            <i className="fas fa-ticket text-[hsl(263,70%,66%)] text-xl"></i>
          </div>
        </div>
      </div>

      <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400">Next Draw</p>
            <p className="text-2xl font-bold text-amber-400">2h 34m</p>
          </div>
          <div className="w-12 h-12 bg-amber-400/20 rounded-lg flex items-center justify-center">
            <i className="fas fa-clock text-amber-400 text-xl"></i>
          </div>
        </div>
      </div>
    </div>
  );
}
