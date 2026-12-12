import React from 'react'
import HeroSection from '../components/HeroComponent.jsx'
import HomeDashboard from '../components/HomeDashboard.jsx'
import PreFooter from '../components/HomePrefooter.jsx'
import NextClassReminder from '../../planner/components/Reminder.jsx'
import NextAssignmentReminder from '../../planner/components/NextAssignmentReminder.jsx'
import NextQuizReminder from '../../planner/components/NextQuizReminder.jsx'
import UpcomingAlerts from '../../planner/components/ReminderComponent.jsx'
import Testinomials from '../components/Testimonials.jsx'
import Coursecard from '../../courses/components/CourseCard.jsx'
const HomePage = () => {

  return (
    <>
    <HeroSection/>
    <UpcomingAlerts/>
    <HomeDashboard/>
    <NextClassReminder/>
    <NextAssignmentReminder/>
    <NextQuizReminder/>
    <Coursecard/>
    <Testinomials/>
    <PreFooter/>

    </>
  )
}
export default HomePage;