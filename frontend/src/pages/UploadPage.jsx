import MainLayout from '../layouts/MainLayout'
import UploadCard from '../components/UploadCard'

export default function UploadPage() {

  return (
    <MainLayout>

      <h1 className='text-3xl font-bold mb-6'>
        Upload Data Sources
      </h1>

      <div className='grid grid-cols-3 gap-6'>

        <UploadCard title='SAP Upload' />

        <UploadCard title='Utility Upload' />

        <UploadCard title='Travel Upload' />

      </div>

    </MainLayout>
  )
}