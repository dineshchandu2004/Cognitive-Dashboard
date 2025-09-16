import {BarChart, Bar, XAxis, YAxis, Tooltip, ScatterChart, Scatter, CartesianGrid, RadarChart, Radar, PolarGrid, PolarAngleAxis} from 'recharts'

const data = [
  {skill:'Comprehension', score:75},
  {skill:'Attention', score:70},
  {skill:'Focus', score:65},
  {skill:'Retention', score:72}
]

const scatterData = [
  {attention:60, score:70},
  {attention:75, score:80},
  {attention:50, score:65}
]

const radarData = [
  {subject:'Comprehension', A:80},
  {subject:'Attention', A:70},
  {subject:'Focus', A:65},
  {subject:'Retention', A:75},
  {subject:'Score', A:78}
]

export default function Charts(){
  return (
    <div style={{margin:'20px 0'}}>
      <h2>Charts</h2>
      <BarChart width={400} height={250} data={data}>
        <XAxis dataKey="skill" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="score" fill="#8884d8" />
      </BarChart>
      <ScatterChart width={400} height={250}>
        <CartesianGrid />
        <XAxis dataKey="attention" />
        <YAxis dataKey="score" />
        <Tooltip />
        <Scatter data={scatterData} fill="#82ca9d" />
      </ScatterChart>
      <RadarChart outerRadius={90} width={400} height={250} data={radarData}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <Radar name="Student" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
      </RadarChart>
    </div>
  )
}
