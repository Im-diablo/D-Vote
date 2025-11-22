import { ContestantStruct, PollStruct } from '@/utils/types'
import Image from 'next/image'
import React from 'react'
import { FaCrown } from 'react-icons/fa'

const Winner: React.FC<{ contestants: ContestantStruct[]; poll: PollStruct }> = ({
  contestants,
  poll,
}) => {
  // Only show winner if poll has ended
  if (Date.now() < poll.endsAt || contestants.length === 0) return null

  // Find the highest vote count
  const maxVotes = Math.max(...contestants.map(c => c.votes))
  
  // Get all contestants with the highest votes (handles ties)
  const winners = contestants.filter(c => c.votes === maxVotes)
  
  // If no votes cast, show no winner
  if (maxVotes === 0) {
    return (
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold text-gray-400">No Winner</h2>
        <p className="text-gray-500">No votes were cast in this poll</p>
      </div>
    )
  }

  return (
    <div className="text-center py-8 space-y-4">
      {winners.length === 1 ? (
        <div>
          <h2 className="text-3xl font-bold text-yellow-400 flex items-center justify-center gap-2">
            <FaCrown className="text-yellow-400" />
            Winner!
          </h2>
          <div className="mt-4 flex justify-center">
            <WinnerCard contestant={winners[0]} />
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-3xl font-bold text-yellow-400 flex items-center justify-center gap-2">
            <FaCrown className="text-yellow-400" />
            It's a Tie!
          </h2>
          <p className="text-gray-300 mb-4">{winners.length} contestants tied with {maxVotes} votes each</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-items-center">
            {winners.map((winner, i) => (
              <WinnerCard key={i} contestant={winner} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

const WinnerCard: React.FC<{ contestant: ContestantStruct }> = ({ contestant }) => {
  return (
    <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-1 rounded-2xl">
      <div className="bg-[#151515] rounded-2xl p-4 space-y-3 w-64">
        <div className="w-full h-32 rounded-xl overflow-hidden">
          <Image
            className="w-full h-full object-cover"
            width={200}
            height={128}
            src={contestant.image}
            alt={contestant.name}
          />
        </div>
        <h3 className="text-xl font-bold text-yellow-400 capitalize">{contestant.name}</h3>
        <p className="text-lg font-semibold text-white">{contestant.votes} votes</p>
      </div>
    </div>
  )
}

export default Winner