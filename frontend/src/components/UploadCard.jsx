import { useState } from 'react'

export default function UploadCard({ title }) {

  const [file, setFile] = useState(null)

  const handleUpload = () => {

    if (!file) {
      alert('Please select a file')
      return
    }

    alert(`${title} uploaded successfully`)
  }

  return (
    <div className='bg-white p-6 rounded shadow'>

      <h2 className='text-2xl font-bold mb-4'>
        {title}
      </h2>

      <input
        type='file'
        onChange={(e) => setFile(e.target.files[0])}
        className='mb-4'
      />

      <button
        onClick={handleUpload}
        className='bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700'
      >
        Upload
      </button>

    </div>
  )
}