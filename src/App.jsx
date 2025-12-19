import React, { useState } from 'react'

const App = () => {

const [title, setTitle] = useState('')
const [details, setDetails] = useState('')
const [data, setData] = useState([])

const deleteNote = (index) => {
    const copyData = [...data];
    copyData.splice(index, 1);
    setData(copyData);
}
  

const submitHandler = (e) => {
    e.preventDefault();

    const copyData = [...data];
    copyData.push({title, details});
    setData(copyData);
    
    

    setTitle('');
    setDetails('');
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }}
      className='flex lg:w-1/2 items-start flex-col gap-4 p-10'
      >
        <h1 className='text-4xl font-bold'>Add Notes...</h1>
          <input 
            type="text" 
            placeholder="Enter Notes Heading" 
            className='px-5 w-full font-medium py-2 border-2 outline-none rounded' 
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          />
          <textarea 
            type="text"
            placeholder="Enter Notes Here..."
            className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none rounded'
            value={details}
            onChange={(e)=>setDetails(e.target.value)}
          >

          </textarea>
          <button className='bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 rounded'>Add Notes</button>
      </form>
      <div className='lg:border-l-2 lg:w-1/2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes...</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
          {data.map((note, index)=>{
            return(
              <div key={index} id='note' className='flex flex-col justify-between overflow-auto item-start relative h-52 w-40 rounded-xl text-black pt-9 pb-4 px-4 bg-cover bg-[url("https://www.nicepng.com/png/full/67-679001_notes-document-notepad-office-reminder-sticky-note-paper.png")]'>
                <div>
                  <h3 className='leading-tight text-xl font-bold'>{note.title}</h3>
                  <p className='mt-2 leading-tight font-medium text-gray-77'>{note.details}</p>
                </div>
                <button onClick={() => {
                  deleteNote(index);
                }} className='w-full py-1 text-xs rounded font-bold bg-red-500 cursor-pointer active:scale-95 text-white '>Delete</button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
