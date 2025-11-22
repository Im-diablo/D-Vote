import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import Details from '@/components/Details'
import Contestants from '@/components/Contestants'
import Head from 'next/head'
import ContestPoll from '@/components/ContestPoll'
import { GetServerSidePropsContext } from 'next'
import { getContestants, getPoll } from '@/services/blockchain'
import { ContestantStruct, PollStruct, RootState } from '@/utils/types'
import { useDispatch, useSelector } from 'react-redux'
import { globalActions } from '@/store/globalSlices'
import { useEffect, useState } from 'react'
import UpdatePoll from '@/components/UpdatePoll'
import DeletePoll from '@/components/DeletePoll'
import ChatButton from '@/components/ChatButton'
import ChatModal from '@/components/ChatModal'
import { getGroup, checkAndJoinPollGroup, initCometChat } from '@/services/chat'
import { useRouter } from 'next/router'
import { toast } from 'react-toastify'
export default function Polls() {
  const dispatch = useDispatch()
  const { setPoll, setContestants, setGroup } = globalActions
  const { poll, contestants, currentUser, group, wallet } = useSelector(
    (states: RootState) => states.globalStates
  )
  const router = useRouter()
  const { id } = router.query

  useEffect(() => {
    const fetchData = async () => {
      // Clear previous group state when switching polls
      dispatch(setGroup(null))
      
      if (id && wallet) {
        try {
          const [pollResult, contestantResult] = await Promise.all([
            getPoll(Number(id)),
            getContestants(Number(id))
          ])
          dispatch(setPoll(pollResult))
          dispatch(setContestants(contestantResult))
        } catch (error) {
          console.error('Failed to fetch poll data:', error)
        }
      }

      // Initialize CometChat and check for existing group
      if (typeof window !== 'undefined' && id && poll) {
        try {
          await initCometChat()
          
          if (poll) {
            // Check if group exists and auto-join if possible
            const groupData = await checkAndJoinPollGroup(Number(id), poll.title)
            if (groupData) {
              dispatch(setGroup(JSON.parse(JSON.stringify(groupData))))
            } else {
              // Fallback: just check if group exists without joining
              const existingGroup = await getGroup(`guid_${id}`)
              if (existingGroup) {
                dispatch(setGroup(JSON.parse(JSON.stringify(existingGroup))))
              }
            }
          }
        } catch (error) {
          console.warn('Failed to initialize chat or fetch group data:', error)
        }
      }
      

    }

    fetchData()
  }, [dispatch, setPoll, setContestants, setGroup, id, poll, wallet])



  // Cleanup group state when component unmounts
  useEffect(() => {
    return () => {
      dispatch(setGroup(null))
    }
  }, [dispatch, setGroup])

  return (
    <>
      {poll && (
        <Head>
          <title>Poll | {poll.title}</title>
          <link rel="icon" href="/favicon.ico" />
        </Head>
      )}

      <div className="min-h-screen relative backdrop-blur">
        <div
          className="absolute inset-0 before:absolute before:inset-0
          before:w-full before:h-full before:bg-[url('/assets/images/bg.jpeg')]
          before:blur-sm before:z-[-1] before:bg-no-repeat before:bg-cover"
        />

        <section className="relative px-5 py-10 space-y-16 text-white sm:p-10">
          <Navbar />
          {poll && <Details poll={poll} />}
          {poll && contestants && <Contestants poll={poll} contestants={contestants} />}
          <Footer />
        </section>

        {poll && (
          <>
            <UpdatePoll pollData={poll} />
            <DeletePoll poll={poll} />
            <ContestPoll poll={poll} />
            <ChatModal group={group} />
            <ChatButton poll={poll} group={group} />
          </>
        )}
      </div>
    </>
  )
}

// Removed SSR for faster page loads
