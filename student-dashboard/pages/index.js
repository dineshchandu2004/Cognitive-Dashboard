import Overview from '../components/Overview'
import Charts from '../components/Charts'
import StudentTable from '../components/StudentTable'
import Insights from '../components/Insights'

export default function Home() {
  return (
    <div style={{padding:'20px', fontFamily:'Arial'}}>
      <h1>📊 Student Performance Dashboard</h1>
      <Overview />
      <Charts />
      <StudentTable />
      <Insights />
    </div>
  )
}
