export default function HowItWorks() {
  return (
    <div className="bg-[hsl(215,28%,17%)] border border-[hsl(215,27%,32%)] rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 flex items-center">
        <i className="fas fa-info-circle text-[hsl(188,94%,43%)] mr-3"></i>
        How It Works
      </h3>
      
      <div className="space-y-4 text-sm">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-[hsl(263,70%,66%)] rounded-full flex items-center justify-center mt-0.5">
            <span className="text-xs font-bold">1</span>
          </div>
          <div>
            <p className="text-white font-medium">Enter the Lottery</p>
            <p className="text-gray-400">Send 0.05 ETH to join the current round</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-[hsl(188,94%,43%)] rounded-full flex items-center justify-center mt-0.5">
            <span className="text-xs font-bold">2</span>
          </div>
          <div>
            <p className="text-white font-medium">Random Selection</p>
            <p className="text-gray-400">Chainlink VRF picks a provably random winner</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center mt-0.5">
            <span className="text-xs font-bold">3</span>
          </div>
          <div>
            <p className="text-white font-medium">Winner Takes All</p>
            <p className="text-gray-400">95% goes to winner, 5% for operations</p>
          </div>
        </div>
      </div>
    </div>
  );
}
