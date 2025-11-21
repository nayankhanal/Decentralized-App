import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { contractAddress, contractABI } from "../contracts/HelloWorld";
import { MessageCircle, Send, Sparkles } from 'lucide-react';

function Home() {
    const [message, setMessage] = useState("");
    const [newMessage, setNewMessage] = useState("");
    const [contract, setContract] = useState(null);

    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        const loadContract = async () => {
            if (window.ethereum){
                const provider = new ethers.BrowserProvider(window.ethereum);                
                await provider.send("eth_requestAccounts", []);
                const signer = await provider.getSigner();
                const helloContract = new ethers.Contract(contractAddress, contractABI, signer);
                setContract(helloContract);

                console.log(helloContract);
                const currentMessage = await helloContract.message();
                console.log(currentMessage);
                
                setMessage(currentMessage);
            }
        }
        loadContract();
    }, []);

    const updateMessage = async () => {
        if (!newMessage.trim()) return;
        setIsUpdating(true);

        if(contract){
            const tx = await contract.setMessage(newMessage)
            await tx.wait();
            const updated = await contract.message();
            setMessage(updated);
            setNewMessage("");
        }
        setIsUpdating(false);
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
        updateMessage();
        }
    };

    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-4 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-8 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div>
        </div>

        <div className="relative w-full max-w-md">
          {/* Main card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 transform hover:scale-105 transition-all duration-300">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mb-4 shadow-lg">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                HelloWorld Contract
              </h1>
              <div className="flex items-center justify-center gap-1 text-purple-300">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm">Smart Contract Interface</span>
                <Sparkles className="w-4 h-4" />
              </div>
            </div>

            {/* Current message display */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-purple-300 mb-3">
                Current Message
              </label>
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-2xl p-4 border border-purple-400/30">
              {
                  message !== "" ? (
                      <p className="text-white text-lg font-medium transition-all duration-500">
                          {message}
                      </p>
                  ): (
                      <p className="text-gray-400 text-sm font-small transition-all duration-500">
                          No message yet
                      </p>
                  )
              }
              </div>
            </div>

            {/* Input section */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-purple-300">
                Update Message
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your new message..."
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <button
                onClick={updateMessage}
                disabled={!newMessage.trim() || isUpdating}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-3 px-6 rounded-2xl shadow-lg transform hover:scale-105 active:scale-95 transition-all duration-200 disabled:transform-none disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isUpdating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Updating...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Update Message
                  </>
                )}
              </button>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-pink-400 rounded-full opacity-60 animate-ping"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-purple-400 rounded-full opacity-60 animate-ping delay-500"></div>
          </div>

          {/* Floating particles */}
          <div className="absolute top-0 left-0 w-2 h-2 bg-purple-400 rounded-full opacity-60 animate-bounce"></div>
          <div className="absolute top-1/4 right-0 w-1 h-1 bg-pink-400 rounded-full opacity-60 animate-bounce delay-300"></div>
          <div className="absolute bottom-1/4 left-0 w-1 h-1 bg-indigo-400 rounded-full opacity-60 animate-bounce delay-700"></div>
        </div>
        </div>
      </>
    )
}

export default Home