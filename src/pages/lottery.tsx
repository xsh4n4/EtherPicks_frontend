import Header from "@/components/Header";
import LotteryStats from "@/components/LotteryStats";
import EnterLottery from "@/components/EnterLottery";
import RecentWinners from "@/components/RecentWinners";
import CurrentPlayers from "@/components/CurrentPlayers";
import ContractInfo from "@/components/ContractInfo";
import HowItWorks from "@/components/HowItWorks";

export default function Lottery() {
  return (
    <div className="min-h-screen bg-[hsl(222,84%,3%)] text-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[hsl(263,70%,66%)] to-[hsl(188,94%,43%)] bg-clip-text text-transparent">
              Decentralized Lottery
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Enter the fully transparent, blockchain-powered lottery. Winners selected using Chainlink VRF for provable randomness.
          </p>
        </div>

        {/* Lottery Stats */}
        <LotteryStats />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <EnterLottery />
            <RecentWinners />
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <CurrentPlayers />
            <ContractInfo />
            <HowItWorks />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[hsl(222,84%,5%)] border-t border-[hsl(215,27%,32%)] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold text-[hsl(263,70%,66%)] mb-4">EtherPicks</h3>
              <p className="text-gray-400 mb-4 max-w-md">
                The first fully decentralized lottery on Ethereum. Transparent, fair, and powered by Chainlink's verifiable randomness.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-[hsl(188,94%,43%)] transition-colors">
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-[hsl(188,94%,43%)] transition-colors">
                  <i className="fab fa-discord text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-[hsl(188,94%,43%)] transition-colors">
                  <i className="fab fa-github text-xl"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[hsl(188,94%,43%)] transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-[hsl(188,94%,43%)] transition-colors">Smart Contract</a></li>
                <li><a href="#" className="hover:text-[hsl(188,94%,43%)] transition-colors">Audit Report</a></li>
                <li><a href="#" className="hover:text-[hsl(188,94%,43%)] transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[hsl(188,94%,43%)] transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[hsl(188,94%,43%)] transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[hsl(188,94%,43%)] transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[hsl(215,27%,32%)] mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 EtherPicks. This is a testnet demonstration. Please gamble responsibly.</p>
            <p className="mt-2">Powered by Chainlink VRF • Built on Ethereum</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
