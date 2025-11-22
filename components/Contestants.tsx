import { truncate, voteCandidate } from '@/services/blockchain'
import { ContestantStruct, PollStruct, RootState } from '@/utils/types'
import React from 'react'
import { BiUpvote } from 'react-icons/bi'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { showErrorToast } from '@/utils/errorHandler'
import SafeImage from './SafeImage'
import Winner from './Winner'

const Contestants: React.FC<{ contestants: ContestantStruct[]; poll: PollStruct }> = ({
  contestants,
  poll,
}) => {
  // Sort contestants by votes (highest first)
  const sortedContestants = [...contestants].sort((a, b) => b.votes - a.votes)

  return (
    <div className="space-y-8">
      <h1 className="text-center text-[48px] font-[600px]">Contestants</h1>
      
      <Winner contestants={sortedContestants} poll={poll} />

      <div className="grid grid-cols-1 xl:grid-cols-2 pb-7 gap-[62px] sm:w-2/3 xl:w-11/12 mx-auto">
        {sortedContestants.map((contestant, i) => (
          <Contestant poll={poll} contestant={contestant} key={i} rank={i + 1} />
        ))}
      </div>
    </div>
  )
}

const Contestant: React.FC<{ contestant: ContestantStruct; poll: PollStruct; rank: number }> = ({
  contestant,
  poll,
  rank,
}) => {
  const { wallet } = useSelector((states: RootState) => states.globalStates)

  const voteContestant = async () => {
    if (wallet === '') {
      toast.warning('Please connect your wallet first!')
      return
    }

    try {
      await toast.promise(
        voteCandidate(poll.id, contestant.id),
        {
          pending: 'Submitting your vote...',
          success: 'Vote cast successfully! 🗳️',
          error: 'Failed to cast vote'
        }
      )
      // Refresh page to show updated state
      window.location.reload()
    } catch (error) {
      showErrorToast(error)
    }
  }
  return (
    <div className="flex justify-start items-center space-x-2 md:space-x-8 mt-5 md:mx-auto">
      <div className="w-[187px] sm:w-[324px] h-[229px] sm:h-[180px] rounded-[24px] overflow-hidden">
        <SafeImage
          className="w-full h-full object-cover"
          width={3000}
          height={500}
          src={contestant.image}
          alt={contestant.name}
          fallbackText={`${contestant.name}'s photo`}
        />
      </div>

      <div
        className="bg-[#151515] h-[229px] w-[186px] sm:w-[253px] sm:h-fit rounded-[24px]
        space-y-2 flex justify-center items-center flex-col pt-2 pb-2 px-3"
      >
        <div className="flex items-center justify-center gap-2">
          {rank === 1 && Date.now() >= poll.endsAt && contestant.votes > 0 && (
            <span className="text-yellow-400 text-xl">👑</span>
          )}
          <h1 className="text-[16px] sm:text-[20px] font-[600px] capitalize">{contestant.name}</h1>
        </div>
        <p className="text-sm text-gray-400">Rank #{rank}</p>

        <div
          className="flex items-center justify-center w-full
          rounded-[10px] space-x-2"
        >
          <div className="w-[32px] h-[32px] rounded-full bg-[#2C2C2C]" />
          <p className="text-[14px] font-[500px]">
            {truncate({ text: contestant.voter, startChars: 4, endChars: 4, maxLength: 11 })}
          </p>
        </div>

        <button
          onClick={voteContestant}
          disabled={
            wallet
              ? contestant.voters.includes(wallet) ||
                Date.now() < poll.startsAt ||
                Date.now() >= poll.endsAt
              : true
          }
          className={`w-[158px] sm:w-[213px] h-[48px] rounded-[30.5px] ${
            (wallet && poll.voters.includes(wallet)) ||
            Date.now() < poll.startsAt ||
            Date.now() >= poll.endsAt
              ? 'bg-[#B0BAC9] cursor-not-allowed'
              : 'bg-[#1B5CFE]'
          }`}
        >
          {wallet && contestant.voters.includes(wallet) ? 'Voted' : 'Vote'}
        </button>

        <div className="w-[86px] h-[32px] flex items-center justify-center gap-3">
          <div className="w-[32px] h-[32px] rounded-[9px] py-[8px] px-[9px] bg-[#0E1933]">
            <BiUpvote size={20} className="text-[#1B5CFE]" />
          </div>
          <p className="text-[14px] font-[600px]">{contestant.votes} vote</p>
        </div>
      </div>
    </div>
  )
}

export default Contestants
