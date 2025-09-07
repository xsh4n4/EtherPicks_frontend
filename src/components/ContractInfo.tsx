import { Button } from "@/components/ui/button";

export default function ContractInfo() {
  return (
    <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center">
        <i className="fas fa-code text-[hsl(263,70%,66%)] mr-3"></i>
        Contract Info
      </h3>
      
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-400 mb-1">Contract Address</p>
          <p className="font-mono text-xs bg-[hsl(222,84%,3%)] p-2 rounded border break-all">
            0x742d35Cc6634C0532925a3b8D45524d4b2d4b2d
          </p>
        </div>
        
        <div>
          <p className="text-sm text-gray-400 mb-1">VRF Coordinator</p>
          <p className="font-mono text-xs bg-[hsl(222,84%,3%)] p-2 rounded border break-all">
            0x8103B0A8A00be2DDC778e6e7eaa21791Cd364625
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-400">Network</p>
            <p className="text-white">Sepolia</p>
          </div>
          <div>
            <p className="text-gray-400">Version</p>
            <p className="text-green-400">v2.0</p>
          </div>
        </div>
        
        <Button className="w-full bg-[hsl(222,84%,3%)] hover:bg-gray-700 text-white py-2 px-4 rounded-lg text-sm transition-colors duration-200 flex items-center justify-center space-x-2">
          <i className="fas fa-external-link-alt"></i>
          <span>View on Etherscan</span>
        </Button>
      </div>
    </div>
  );
}
