import ComplaintCard from './ComplaintCard'

function ComplaintList({ complaints }) {
  if (complaints.length === 0) {
    return (
      <div className="card empty">
        <p>مفيش شكاوى لسه</p>
      </div>
    )
  }

  return complaints.map((c) => (
    <ComplaintCard key={c.id} complaint={c}/>
  ))
}

export default ComplaintList