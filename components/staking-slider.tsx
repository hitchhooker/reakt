"use client"

import { useState, useCallback, useMemo } from "react"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Coins, TrendingUp } from "lucide-react"
import type { NetworkData, StakingConfig } from "../types/network"
import { useStakingCalculator } from "../hooks/useStakingCalculator"

interface StakingSliderProps {
  readonly network: NetworkData
  readonly onStakingChange: (config: StakingConfig) => void
}

const PRESET_AMOUNTS = [100, 500, 1000, 5000, 10000] as const

export default function StakingSlider({ network, onStakingChange }: StakingSliderProps) {
  const [amountUSD, setAmountUSD] = useState(500)
  const { calculateStaking } = useStakingCalculator(network)

  const stakingConfig = useMemo(() => calculateStaking(amountUSD), [calculateStaking, amountUSD])

  const handleAmountChange = useCallback(
    (value: number[]) => {
      const newAmount = value[0]
      setAmountUSD(newAmount)
      const config = calculateStaking(newAmount)
      onStakingChange(config)
    },
    [calculateStaking, onStakingChange],
  )

  const handlePresetClick = useCallback(
    (amount: number) => {
      setAmountUSD(amount)
      const config = calculateStaking(amount)
      onStakingChange(config)
    },
    [calculateStaking, onStakingChange],
  )

  const getStakingTypeInfo = useMemo(() => {
    switch (stakingConfig.stakingType) {
      case "direct":
        return {
          label: "Direct Node Staking",
          color: "#10B981",
          description: "Stake directly on our validator node",
        }
      case "liquid":
        return {
          label: "Liquid Staking",
          color: "#3B82F6",
          description: "Get liquid staking tokens immediately",
        }
      default:
        return {
          label: "Staking Pool",
          color: "#8B5CF6",
          description: "Join our managed staking pool",
        }
    }
  }, [stakingConfig.stakingType])

  if (network.isTestnet) {
    return (
      <Card className="bg-green-500/10 border-green-500/20">
        <CardContent className="p-4">
          <div className="text-center">
            <p className="text-green-400 font-medium">Testnet Environment</p>
            <p className="text-green-300 text-sm">No real value staking required</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardContent className="p-6 space-y-6">
        {/* Preset Amount Buttons */}
        <div className="flex flex-wrap gap-2">
          {PRESET_AMOUNTS.map((amount) => (
            <button
              key={amount}
              onClick={() => handlePresetClick(amount)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                amountUSD === amount ? "bg-[#09fcf5] text-black" : "bg-slate-700 text-gray-300 hover:bg-slate-600"
              }`}
            >
              ${amount.toLocaleString()}
            </button>
          ))}
        </div>

        {/* Amount Slider */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm">Staking Amount</span>
            <div className="flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-green-400" />
              <span className="text-white font-bold">${amountUSD.toLocaleString()}</span>
            </div>
          </div>

          <Slider
            value={[amountUSD]}
            onValueChange={handleAmountChange}
            max={50000}
            min={10}
            step={10}
            className="w-full"
          />

          <div className="flex justify-between text-xs text-gray-500">
            <span>$10</span>
            <span>$50,000</span>
          </div>
        </div>

        {/* Token Amount Display */}
        {network.priceData && (
          <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
            <div className="flex items-center space-x-2">
              <Coins className="w-4 h-4 text-blue-400" />
              <span className="text-gray-400">Token Amount</span>
            </div>
            <span className="text-white font-bold">
              {stakingConfig.amount.toFixed(2)} {network.nativeToken}
            </span>
          </div>
        )}

        {/* Staking Type Badge */}
        <div className="flex items-center justify-between">
          <Badge
            variant="outline"
            style={{
              borderColor: getStakingTypeInfo.color,
              color: getStakingTypeInfo.color,
            }}
          >
            {getStakingTypeInfo.label}
          </Badge>
          <span className="text-xs text-gray-400">{getStakingTypeInfo.description}</span>
        </div>

        {/* Estimated Rewards */}
        <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm">Est. Annual Rewards</span>
          </div>
          <span className="text-green-400 font-bold">
            {stakingConfig.estimatedRewards.toFixed(2)} {network.nativeToken}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
