export default function StudentTable(){
  const students = [
    {id:1, name:'Student1', score:78},
    {id:2, name:'Student2', score:65},
    {id:3, name:'Student3', score:82}
  ]

  return (
    <div style={{margin:'20px 0'}}>
      <h2>Student Table</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Score</th></tr>
        </thead>
        <tbody>
          {students.map(s=>(
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
