import { Button } from "@/components/ui/button";
import { useWalletStore } from "@/lib/store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function EnterLottery() {
  const { isConnected, address } = useWalletStore();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEntering, setIsEntering] = useState(false);

  const enterLotteryMutation = useMutation({
    mutationFn: async () => {
      if (!address) throw new Error("Wallet not connected");
      
      setIsEntering(true);
      
      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      return apiRequest("POST", "/api/lottery/enter", { address });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Successfully entered the lottery!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/lottery/current"] });
      setIsEntering(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to enter lottery",
        variant: "destructive",
      });
      setIsEntering(false);
    },
  });

  const handleEnterLottery = () => {
    if (!isConnected) {
      toast({
        title: "Wallet Required",
        description: "Please connect your wallet first",
        variant: "destructive",
      });
      return;
    }
    
    enterLotteryMutation.mutate();
  };

  return (
    <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-8">
      <h3 className="text-2xl font-bold mb-6 flex items-center">
  <i className="fas fa-ticket text-[hsl(263,70%,66%)] mr-3 shadow-none animate-none"></i>
  Enter Lottery
</h3>

      
      <div className="space-y-6">
        <div className="bg-[hsl(222,84%,3%)] border border-[hsl(215,27%,32%)] rounded-lg p-6">
          <h4 className="text-lg font-semibold mb-4">Lottery Details</h4>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Entry Fee:</span>
              <span className="text-white font-mono">0.05 ETH</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Current Odds:</span>
              <span className="text-[hsl(188,94%,43%)]">1 in 247</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Smart Contract:</span>
              <span className="text-[hsl(263,70%,66%)] font-mono text-xs">0x742d...4b2d</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Randomness:</span>
              <span className="text-green-400">Chainlink VRF</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button 
            onClick={handleEnterLottery}
            disabled={enterLotteryMutation.isPending || isEntering}
            className="w-full bg-gradient-to-r from-[hsl(263,70%,66%)] to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            {isEntering ? (
              <>
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Processing Transaction...
              </>
            ) : (
              <>
                <i className="fas fa-bolt mr-2"></i>
                Enter Lottery (0.05 ETH)
              </>
            )}
          </Button>
          <p className="text-sm text-gray-400 mt-3">
            Make sure you have enough ETH for entry fee + gas fees
          </p>
        </div>

        {/* Transaction Status */}
        {isEntering && (
          <div className="bg-amber-900/20 border border-amber-600 rounded-lg p-4">
            <div className="flex items-center">
              <i className="fas fa-spinner fa-spin text-amber-400 mr-3"></i>
              <div>
                <p className="text-amber-400 font-medium">Transaction Pending</p>
                <p className="text-sm text-gray-300">Waiting for blockchain confirmation...</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
