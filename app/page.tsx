"use client"
import { useState } from "react"
import dynamic from "next/dynamic"
import { pdf } from "@react-pdf/renderer"

const ReportPDF = dynamic(() => import("./components/ReportPDF"), { ssr: false })

export default function Home() {
  const [fotos, setFotos] = useState<string[]>([])
  const [beschreibungen, setBeschreibungen] = useState<string[]>(["", "", "", ""])
  const [kommentar, setKommentar] = useState("")
  const [titel, setTitel] = useState("")
  const [datum, setDatum] = useState(new Date().toISOString().split("T")[0])
  const [laden, setLaden] = useState(false)

  function handleFotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
  const files = Array.from(e.target.files || []).slice(0, 4)
  
  const promises = files.map(
    (file) =>
      new Promise<string>((resolve) => {
        const reader = new FileReader()
        reader.onload = () => {
          const img = new window.Image()
          img.onload = () => {
            const canvas = document.createElement("canvas")
            canvas.width = img.width
            canvas.height = img.height
            const ctx = canvas.getContext("2d")!
            ctx.drawImage(img, 0, 0)
            resolve(canvas.toDataURL("image/jpeg", 0.85))
          }
          img.src = reader.result as string
        }
        reader.readAsDataURL(file)
      })
  )
  Promise.all(promises).then((results) => setFotos(results))
}

  function handleBeschreibung(index: number, wert: string) {
    const neu = [...beschreibungen]
    neu[index] = wert
    setBeschreibungen(neu)
  }

  async function handlePDFGenerieren() {
    setLaden(true)
    try {
      const { default: ReportPDFKomponente } = await import("./components/ReportPDF")
      const blob = await pdf(
        <ReportPDFKomponente
          titel={titel}
          datum={datum}
          fotos={fotos}
          beschreibungen={beschreibungen}
          kommentar={kommentar}
        />
      ).toBlob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${titel || "report"}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error("PDF Fehler:", err)
      alert("PDF konnte nicht erstellt werden.")
    }
    setLaden(false)
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6 space-y-8">

        <h1 className="text-2xl font-bold text-gray-800">Report erstellen</h1>

        {/* Sektion 0: Titel & Datum */}
        <section>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Report-Info</h2>
          <div className="space-y-2">
            <input
              type="text"
              placeholder="Titel des Reports"
              value={titel}
              onChange={(e) => setTitel(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="date"
              value={datum}
              onChange={(e) => setDatum(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </section>

        {/* Sektion 1: Fotos */}
        <section>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Fotos</h2>
          <label className="block mb-4 cursor-pointer w-full border-2 border-dashed border-blue-400 rounded-lg p-4 text-center text-blue-500 hover:bg-blue-50 transition">
            📁 Fotos auswählen (max. 4)
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFotoUpload}
            />
          </label>
          <div className="grid grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-40 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center overflow-hidden"
              >
                {fotos[i] ? (
                  <img src={fotos[i]} className="h-full w-full object-cover rounded-lg" />
                ) : (
                  <span className="text-gray-400 text-sm">Foto {i + 1}</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Sektion 2: Beschreibungen */}
        <section>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Beschreibungen</h2>
          <div className="space-y-2">
            {[0, 1, 2, 3].map((i) => (
              <input
                key={i}
                type="text"
                placeholder={`Beschreibung Foto ${i + 1}`}
                value={beschreibungen[i]}
                onChange={(e) => handleBeschreibung(i, e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            ))}
          </div>
        </section>

        {/* Sektion 3: Kommentar */}
        <section>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Kommentar</h2>
          <textarea
            rows={5}
            placeholder="Allgemeiner Kommentar zum Report..."
            value={kommentar}
            onChange={(e) => setKommentar(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </section>

        <button
          onClick={handlePDFGenerieren}
          disabled={laden}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg transition"
        >
          {laden ? "PDF wird erstellt..." : "PDF generieren"}
        </button>

      </div>
    </main>
  )
}