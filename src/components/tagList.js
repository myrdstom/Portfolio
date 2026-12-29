import React from "react"

const TagList = ({ label, items }) => (
  <ul className="tags" aria-label={label}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
)

export default TagList
