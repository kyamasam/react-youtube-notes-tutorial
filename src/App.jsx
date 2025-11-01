import { useState } from "react";

function App() {

  const [notes, setNotes] = useState([
    {
      "title": "This is my first note",
      "contents": "This is the content of the note"
    },
    {
      "title": "This is my second note",
      "contents": "This is the content of the note"
    },
    {
      "title": "This is my third note",
      "contents": "This is the content of the note"
    }
  ])

  return (

    <div className="container flex h-screen items-center justify-center">
      <div className="flex flex-col  gap-2">
        {
          notes.map((note, index) => (
            <div key={index} className="rounded-md  ">
              <p>{index + 1}.{note.title}</p>
              <div>{note.contents}</div>
            </div>
          ))

        }

      </div>
    </div>
  )
}

export default App
