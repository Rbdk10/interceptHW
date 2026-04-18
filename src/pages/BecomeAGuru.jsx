import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import heic2any from 'heic2any'
import { useAuth } from '../lib/AuthContext'
import { supabase } from '../lib/supabase'

const SUBJECTS = [
  'Mathematics', 'Computer Science', 'Chemistry', 'Physics',
  'Economics', 'English', 'Biology', 'Law',
]

const GRADES = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Masters', 'PhD']

export default function BecomeAGuru() {
  const navigate = useNavigate()
  const { account, session } = useAuth()
  const [grade, setGrade] = useState('')
  const [selectedSubjects, setSelectedSubjects] = useState([])
  const [idFile, setIdFile] = useState(null)
  const [idFileName, setIdFileName] = useState('')
  const [converting, setConverting] = useState(false)
  const [showGradeModal, setShowGradeModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  function toggleSubject(subject) {
    setSelectedSubjects((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    if (selectedSubjects.length === 0) {
      setError('Select at least one subject.')
      return
    }

    setLoading(true)

    let idDocumentPath = null
    if (idFile) {
      const path = `${account.id}/${idFileName}`
      const { error: uploadError } = await supabase.storage
        .from('guru-verifications')
        .upload(path, idFile, { upsert: true })

      if (uploadError) {
        setLoading(false)
        setError(`Could not upload ID document: ${uploadError.message}`)
        return
      }
      idDocumentPath = path
    }

    const { error: upsertError } = await supabase.from('gurus').upsert({
      account_id: account.id,
      school: session?.user?.user_metadata?.university || '',
      grade,
      subjects: selectedSubjects,
      id_url: idDocumentPath,
    }, { onConflict: 'account_id' })

    setLoading(false)

    if (upsertError) {
      setError(upsertError.message)
      return
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-offwhite min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-10 w-full max-w-lg text-center">
          <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-gold">
              <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="font-heading text-2xl font-bold text-navy mb-2">Request submitted</h1>
          <p className="text-gray-400 text-sm mb-8">
            We'll review your application and get back to you soon. You'll be notified once you're approved.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-navy text-gold font-medium rounded-lg py-3 px-7 hover:bg-navy/90 transition-colors text-sm"
          >
            Back to home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-offwhite min-h-[calc(100vh-64px)] py-10 px-4 md:px-8">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-gold">
              <path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.949 49.949 0 0 0-9.902 3.912l-.003.002-.34.18a.75.75 0 0 1-.707 0A50.009 50.009 0 0 0 7.5 12.174v-.224c0-.131.067-.248.172-.311a54.614 54.614 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.129 56.129 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z" />
              <path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.285a.75.75 0 0 1-.46.71 47.878 47.878 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.205 47.205 0 0 0-1.346-.808c-.307-.175-.543-.432-.711-.725-.168-.292-.263-.623-.263-.96V15.9a.75.75 0 0 0-.154-.459 49.315 49.315 0 0 0-3.29-3.794.75.75 0 0 1 .186-1.166 49.864 49.864 0 0 1 7.053 3.992Z" />
            </svg>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-2">Become a Guru</h1>
          <p className="text-gray-400 text-sm">Share your knowledge and earn money helping other students.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">

          {/* Step 1 */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 rounded-full bg-navy text-gold font-heading font-bold text-xs flex items-center justify-center shrink-0">1</div>
            <h2 className="text-navy font-medium">Your details</h2>
          </div>

          <div className="mb-8">
            <div>
              <label className="text-navy text-sm font-medium mb-1 block">Year / Grade</label>
              <button
                type="button"
                onClick={() => setShowGradeModal(true)}
                className={`w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-left transition-colors focus:outline-none focus:border-cobalt ${
                  grade ? 'text-navy' : 'text-gray-400'
                }`}
              >
                {grade || 'Select your year'}
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 rounded-full bg-navy text-gold font-heading font-bold text-xs flex items-center justify-center shrink-0">2</div>
            <h2 className="text-navy font-medium">Subjects you can help with</h2>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {SUBJECTS.map((subject) => (
              <button
                key={subject}
                type="button"
                onClick={() => toggleSubject(subject)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selectedSubjects.includes(subject)
                    ? 'bg-navy text-gold'
                    : 'bg-offwhite text-gray-500 hover:bg-gray-200'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>

          {/* Step 3 */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 rounded-full bg-navy text-gold font-heading font-bold text-xs flex items-center justify-center shrink-0">3</div>
            <h2 className="text-navy font-medium">ID document</h2>
          </div>

          <div className="mb-8">
            {idFile ? (
              <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-offwhite px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gold shrink-0">
                    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                  </svg>
                  <p className="text-navy text-sm truncate">{idFileName || 'ID document uploaded'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => { setIdFile(null); setIdFileName('') }}
                  className="ml-3 w-7 h-7 rounded-full bg-navy/80 text-white flex items-center justify-center text-xs hover:bg-navy transition-colors shrink-0"
                >
                  ✕
                </button>
              </div>
            ) : (
              <label className={`block ${converting ? 'cursor-wait' : 'cursor-pointer'}`}>
                <div className="border-2 border-dashed border-gray-200 bg-offwhite rounded-xl p-10 text-center hover:border-gold/40 transition-colors">
                  {converting ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="w-8 h-8 text-gold mx-auto mb-3 animate-spin">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                        <path fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" className="opacity-75" />
                      </svg>
                      <p className="text-navy text-sm font-medium">Converting image…</p>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-gold mx-auto mb-3">
                        <path fillRule="evenodd" d="M11.47 2.47a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1-1.06 1.06l-3.22-3.22V16.5a.75.75 0 0 1-1.5 0V4.81L8.03 8.03a.75.75 0 0 1-1.06-1.06l4.5-4.5Z" clipRule="evenodd" />
                        <path fillRule="evenodd" d="M3 17.25a.75.75 0 0 1 .75.75v2.25c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75V18a.75.75 0 0 1 1.5 0v2.25A2.25 2.25 0 0 1 18 22.5H6a2.25 2.25 0 0 1-2.25-2.25V18a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
                      </svg>
                      <p className="text-navy text-sm font-medium">Click to upload your ID document</p>
                    </>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*,.heic,.heif"
                  className="hidden"
                  disabled={converting}
                  onChange={async (e) => {
                    const file = e.target.files?.[0]
                    if (!file) return

                    const name = file.name?.toLowerCase() || ''
                    const isHeic =
                      file.type === 'image/heic' ||
                      file.type === 'image/heif' ||
                      name.endsWith('.heic') ||
                      name.endsWith('.heif')

                    if (isHeic) {
                      setConverting(true)
                      try {
                        const converted = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 })
                        const jpegBlob = Array.isArray(converted) ? converted[0] : converted
                        setIdFile(jpegBlob)
                        setIdFileName(file.name.replace(/\.(heic|heif)$/i, '.jpg'))
                      } catch (err) {
                        console.error('HEIC conversion failed', err)
                        setError(`Could not read that image: ${err?.message || err}`)
                      } finally {
                        setConverting(false)
                      }
                    } else {
                      setIdFile(file)
                      setIdFileName(file.name)
                    }
                  }}
                />
              </label>
            )}
          </div>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-navy text-gold font-medium rounded-lg py-3 px-7 hover:bg-navy/90 transition-colors text-sm disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit application'}
          </button>
        </form>
      </div>

      {/* Grade select modal */}
      {showGradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowGradeModal(false)}>
          <div className="bg-white rounded-2xl border border-gray-100 w-full max-w-xs mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-navy font-medium text-sm">Select your year</h3>
            </div>
            <ul>
              {GRADES.map((g) => (
                <li key={g}>
                  <button
                    type="button"
                    onClick={() => { setGrade(g); setShowGradeModal(false) }}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-offwhite transition-colors ${
                      grade === g ? 'text-cobalt font-medium bg-cobalt/5' : 'text-navy'
                    }`}
                  >
                    {g}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
