import { Button } from "@/components/ui/button";
import { useWalletStore } from "@/lib/store";

export default function Header() {
  const { isConnected, address, connect, disconnect } = useWalletStore();

  return (
    <header className="bg-[hsl(222,84%,5%)] border-b border-[hsl(215,27%,32%)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-[hsl(263,70%,66%)]">EtherPicks</h1>
            </div>
            {/* <nav className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <a href="#" className="text-white hover:text-[hsl(188,94%,43%)] px-3 py-2 rounded-md text-sm font-medium transition-colors">Lottery</a>
                <a href="#" className="text-gray-300 hover:text-[hsl(188,94%,43%)] px-3 py-2 rounded-md text-sm font-medium transition-colors">History</a>
                <a href="#" className="text-gray-300 hover:text-[hsl(188,94%,43%)] px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
              </div>
            </nav> */}
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-300">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Sepolia Testnet</span>
            </div>
            <Button 
              onClick={isConnected ? disconnect : connect}
              className="bg-[hsl(263,70%,66%)] hover:bg-[hsl(263,70%,56%)] text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
            >
              <i className="fas fa-wallet"></i>
              <span>
                {isConnected 
                  ? `${address?.slice(0, 6)}...${address?.slice(-4)}` 
                  : 'Connect Wallet'
                }
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
