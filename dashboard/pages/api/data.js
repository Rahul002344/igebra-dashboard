import fs from 'fs'
import path from 'path'

export default function handler(req, res) {
  const filePath = path.join(process.cwd(), 'public', 'data', 'students.json')
  const json = fs.readFileSync(filePath, 'utf8')
  const data = JSON.parse(json)
  res.status(200).json({ data })
}
