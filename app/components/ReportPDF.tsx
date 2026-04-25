import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer"

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontFamily: "Helvetica",
    backgroundColor: "#ffffff",
  },

  // Header
  header: {
    marginBottom: 24,
    paddingBottom: 12,
    borderBottom: "2px solid #2563eb",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  titel: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: "#1e3a8a",
  },
  datum: {
    fontSize: 10,
    color: "#6b7280",
  },

  // Foto Grid
  fotoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  fotoBlock: {
    width: "48%",
  },
  foto: {
    width: "100%",
    height: 160,
    objectFit: "cover",
    borderRadius: 4,
  },
  fotoPlaceholder: {
    width: "100%",
    height: 160,
    backgroundColor: "#f3f4f6",
    borderRadius: 4,
    border: "1px solid #e5e7eb",
  },
  beschreibung: {
    fontSize: 9,
    color: "#374151",
    marginTop: 5,
    paddingLeft: 2,
  },

  // Trennlinie
  divider: {
    borderBottom: "1px solid #e5e7eb",
    marginBottom: 16,
  },

  // Kommentar
  kommentarLabel: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#1e3a8a",
    marginBottom: 8,
  },
  kommentarBox: {
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 4,
    border: "1px solid #e5e7eb",
    minHeight: 80,
  },
  kommentarText: {
    fontSize: 10,
    color: "#374151",
    lineHeight: 1.7,
  },

  // Footer
  footer: {
    position: "absolute",
    bottom: 30,
    left: 50,
    right: 50,
    borderTop: "1px solid #e5e7eb",
    paddingTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    fontSize: 8,
    color: "#9ca3af",
  },
})

interface Props {
  titel: string
  datum: string
  fotos: string[]
  beschreibungen: string[]
  kommentar: string
}

export default function ReportPDF({ titel, datum, fotos, beschreibungen, kommentar }: Props) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.titel}>{titel || "Report"}</Text>
          <Text style={styles.datum}>{datum}</Text>
        </View>

        {/* Foto Grid */}
        <View style={styles.fotoGrid}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={styles.fotoBlock}>
              {fotos[i] ? (
                <Image style={styles.foto} src={fotos[i]} />
              ) : (
                <View style={styles.fotoPlaceholder} />
              )}
              {beschreibungen[i] ? (
                <Text style={styles.beschreibung}>{beschreibungen[i]}</Text>
              ) : null}
            </View>
          ))}
        </View>

        {/* Trennlinie */}
        <View style={styles.divider} />

        {/* Kommentar */}
        <Text style={styles.kommentarLabel}>Kommentar</Text>
        <View style={styles.kommentarBox}>
          <Text style={styles.kommentarText}>
            {kommentar || "Kein Kommentar eingetragen."}
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>{titel || "Report"}</Text>
          <Text style={styles.footerText}>{datum}</Text>
        </View>

      </Page>
    </Document>
  )
}