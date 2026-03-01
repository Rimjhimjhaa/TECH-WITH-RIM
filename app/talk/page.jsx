import DirectChannels from "@/components/talk/DirectChannels"
import SignalInitiation from "@/components/talk/SignalInitiation"
import TalkHero from "@/components/talk/TalkHero"




export default function Page() {
  return (
    <main className="bg-[#05070c] text-white overflow-x-hidden">

    
      <TalkHero />
      <SignalInitiation />
      <DirectChannels />

      


    </main>
  )
}