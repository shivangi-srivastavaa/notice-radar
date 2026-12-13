import { useState } from 'react'

function AIAnalyzer({ onAddNotice }) {
    const [noticeText, setNoticeText] = useState('')
    const [result, setResult] = useState(null)

    function analyzeNotice() {
        if (!noticeText.trim()) {
            alert('Please paste a college notice first.')
            return
        }

        const text = noticeText.toLowerCase()

        // Find category
        let category = 'General'

        if (text.includes('exam') || text.includes('semester')) {
            category = 'Exams'
        } else if (text.includes('placement') || text.includes('recruitment')) {
            category = 'Placements'
        } else if (text.includes('fest') || text.includes('event')) {
            category = 'Events'
        } else if (text.includes('class') || text.includes('assignment')) {
            category = 'Academics'
        }

        // Find priority
        let priority = 'Normal'

        if (text.includes('urgent') || text.includes('immediately')) {
            priority = 'Urgent'
        } else if (text.includes('important') || text.includes('deadline')) {
            priority = 'Important'
        }

        // Extract title from notice heading
        const lines = noticeText
            .split('\n')
            .map(line => line.trim())
            .filter(Boolean)

        const titleLine = lines.find(line =>
            !/^(urgent|important|notice|urgent notice|important notice)$/i.test(line)
        )

        const title = titleLine || 'College Notice'

        // Find dates and remove duplicates
        const dateMatches = noticeText.match(
            /\b(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{1,2}\s+(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4})\b/gi
        ) || []

        const dates = [...new Set(
            dateMatches.map(date => date.trim())
        )]

        // Convert first date into YYYY-MM-DD
        let dateISO = ''

        if (dates.length > 0) {
            const match = dates[0].match(
                /^(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/i
            )

            if (match) {
                const months = {
                    january: '01',
                    february: '02',
                    march: '03',
                    april: '04',
                    may: '05',
                    june: '06',
                    july: '07',
                    august: '08',
                    september: '09',
                    october: '10',
                    november: '11',
                    december: '12'
                }

                dateISO = `${match[3]}-${months[match[2].toLowerCase()]}-${match[1].padStart(2, '0')}`
            }
        }

        // Find action sentences
        const sentences = noticeText
            .split(/[.!?]+/)
            .map(sentence => sentence.trim())
            .filter(Boolean)

        const actions = sentences.filter(sentence =>
            /\b(must|should|required|submit|register|complete|attend|apply|bring)\b/i.test(sentence)
        )

        // Create summary
        const summary = sentences
            .filter(sentence => !/^urgent notice$/i.test(sentence))
            .slice(0, 2)
            .join('. ')

        setResult({
            title,
            summary: summary || 'No summary available.',
            category,
            priority,
            dates,
            dateISO,
            actions
        })
    }

    function addToDashboard() {
        if (!result) return

        const newNotice = {
            title: result.title,
            category: result.category,
            date: result.dateISO,
            priority: result.priority,
            description: result.summary
        }

        onAddNotice(newNotice)

        alert('Notice added to dashboard successfully!')
    }

    return (
        <div className="ai-analyzer">
            <h2>🤖 AI Notice Analyzer</h2>

            <p>
                Paste your college notice below to extract important information.
            </p>

            <textarea
                placeholder="Paste your college notice here..."
                value={noticeText}
                onChange={(e) => {
                    setNoticeText(e.target.value)
                    setResult(null)
                }}
            />

            <button onClick={analyzeNotice}>
                ✨ Analyze Notice
            </button>

            {result && (
                <div className="analysis-result">
                    <h3>📋 Analysis Results</h3>

                    <p><strong>Notice Title:</strong> {result.title}</p>

                    <p><strong>Summary:</strong> {result.summary}</p>

                    <p><strong>Category:</strong> {result.category}</p>

                    <p><strong>Priority:</strong> {result.priority}</p>

                    <p><strong>Important Dates:</strong></p>

                    {result.dates.length > 0
                        ? result.dates.map((date, index) => (
                            <p key={index}>📅 {date}</p>
                        ))
                        : <p>No dates found.</p>
                    }

                    <p><strong>Required Actions:</strong></p>

                    {result.actions.length > 0
                        ? result.actions.map((action, index) => (
                            <p key={index}>• {action}</p>
                        ))
                        : <p>No specific actions found.</p>
                    }

                    <button onClick={addToDashboard}>
                        ➕ Add to Dashboard
                    </button>

                    <small>
                        Demo analysis using text-matching rules. Real AI will be connected through Amazon Bedrock.
                    </small>
                </div>
            )}
        </div>
    )
}

export default AIAnalyzer