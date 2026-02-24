"use client"
import CurrentIssue from "../components/currentissue"
import FeedBack from "../components/feedback"
import Footer from "../components/Footer"
import Header from "../components/header"
import IndexingMarquee from "../components/indexing"
import JournalPage from "../components/journal"
import Navbar from "../components/Navbar"
import TopMarquee from "../components/TopMarquee "


function Home() {
  return (
    <div>
        <Header />

        <Navbar />

        <TopMarquee />

        <JournalPage />

        <IndexingMarquee />

        <CurrentIssue />

        <FeedBack />

        <IndexingMarquee />

        <Footer />
    </div>
  )
}

export default Home